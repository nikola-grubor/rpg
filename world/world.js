/* The world codex: every campaign in one world. Data files call WORLD.add(<JSON>); load.js loads each campaign's file in order, then WORLD.ready fires.
   Campaign {id,name,kind,inWorld,file?,system?,years?,played?,party?,npcs?:{who:[entry ids shown with a portrait under the party]},summary,outcome?,src}; session {code,date,title,text,v};
   entry {id,name,kind,role,av?,facts:[{t,v,c}],notes?:[{h?,t,v,c}],links:[[id,type,why]],src}; session.more is a longer account.
   impact {from,to,t,v,who:[entry ids]}: how one campaign shaped another. storyline {id,name,t,v,steps:[{c,t,v,who}]}: one thread followed across campaigns, in order. table {since,story}: when the group started playing, and what came before this world. daily.js (beside campaigns.js) adds memes [{id,file,title,c,who,v}] (images in site/memes/) and quotes [{t,who,c,s?,v}]; ofDay picks one a day. galleries.js adds galleries [{c,groups:[{name,people:[{id,name?,line,quote,v}]}]}], shown on a campaign's page; scenes.js adds scenes [{id,c,s?,title,line,v,wait?}] (pictures in site/scenes/<id>.jpg). An entry's ties are its connections as each file gave them ({to,type,why,c}); from is the campaign whose file is loading (load.js sets it), so a campaign's map shows only its own. bridges: functions load.js runs after the files, before ready (avernus-bridge.js). v is "seen" (players saw it), "dm" (DM only) or "idea" (never played). */
const WORLD=(()=>{
const C={},S={},E={},table={},memes=[],quotes=[],trivia=[],deeds=[],profiles=[],galleries=[],scenes=[],sheets=[],order=[],timeline=[],rules=[],impacts=[],storylines=[],bridges=[];let done=false;const waiting=[];
const uniq=a=>[...new Set(a)];
function addEntry(x){
  const e=E[x.id]||(E[x.id]={id:x.id,name:"",kind:"",role:"",facts:[],notes:[],links:[],ties:[],src:[],campaigns:[]});
  for(const k of ["name","kind","role","av","summary"])if(!e[k]&&x[k])e[k]=x[k];
  e.facts.push(...(x.facts||[]));e.notes.push(...(x.notes||[]));for(const l of x.links||[]){const o=e.links.find(k=>k[0]==l[0]&&k[1]==l[1]);if(!o)e.links.push(l);else if(!o[2]&&l[2])o[2]=l[2]}/* one connection per person and type, whichever campaign names it */for(const [to,type,why] of x.links||[])e.ties.push({to,type:type||"",why:why||"",c:api.from});e.src=uniq([...e.src,...(x.src||[])]);
  e.campaigns=uniq([...e.campaigns,...(x.campaigns||[]),...e.facts.map(f=>f.c),...e.notes.map(f=>f.c)]);
}
function add(d){
  for(const c of d.campaigns||[]){if(!C[c.id])order.push(c.id);C[c.id]=Object.assign(C[c.id]||{},c)}
  for(const [cid,list] of Object.entries(d.sessions||{}))(S[cid]=S[cid]||[]).push(...list);
  for(const x of d.entries||[])addEntry(x);
  timeline.push(...(d.timeline||[]));rules.push(...(d.rules||[]));impacts.push(...(d.impacts||[]));storylines.push(...(d.storylines||[]));Object.assign(table,d.table||{});
  memes.push(...(d.memes||[]));quotes.push(...(d.quotes||[]));trivia.push(...(d.trivia||[]));deeds.push(...(d.deeds||[]));profiles.push(...(d.profiles||[]));galleries.push(...(d.galleries||[]));scenes.push(...(d.scenes||[]));sheets.push(...(d.sheets||[]));
}
/* One pick a day from the date alone (local midnight to midnight), the same for everyone. Each run through the list is shuffled anew, so nothing repeats until everything has had its day. */
function dayNumber(d=new Date()){return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)}
function ofDay(list,d=new Date()){const n=list.length;if(!n)return null;const day=dayNumber(d),run=Math.floor(day/n);
  let s=run*2654435761>>>0;const rnd=()=>{s=s+0x6D2B79F5>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
  const p=[...list.keys()];for(let i=n-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[p[i],p[j]]=[p[j],p[i]]}
  return list[p[day%n]]}
function facts(e,{v,c}={}){return e.facts.filter(f=>(!v||f.v==v)&&(!c||f.c==c))}
/* Notable people with portraits, under a campaign's party. people: [{id,name,role,href,dm?,more?:html,camps:[folders to look for a picture in, best first]}] */
function npcsHTML(people){return people.map(p=>{const src=p.camps.flatMap(c=>[`portraits/${c}/${p.id}.jpg`,`portraits/${c}/${p.id}.png`]);
 return `<li${p.dm?' class="hid"':""}><img src="${esc(src[0])}" data-next="${esc(src.slice(1).join(" "))}" alt="" onerror="const n=this.dataset.next.split(' ').filter(Boolean);if(n.length){this.dataset.next=n.slice(1).join(' ');this.src=n[0]}else this.remove()"><div><a href="${esc(p.href)}">${esc(p.name)}</a>${p.role?`<p>${esc(p.role)}</p>`:""}${p.dm?"<p><b>DM only</b></p>":""}</div>${p.more||""}</li>`}).join("")}
function byCampaign(cid){return Object.values(E).filter(e=>e.campaigns.includes(cid))}
function impactsFor(cid){return impacts.filter(i=>i.from==cid||i.to==cid)}
function ready(fn){done?fn():waiting.push(fn)}
function fire(){done=true;waiting.splice(0).forEach(f=>f())}
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* Connection types, in the order the maps and the Codex list them: [label, colour, plural]. The colours come from webmap.css. */
const TIES={family:["Family","var(--kin)","Family"],ally:["Ally","var(--styx)","Allies"],enemy:["Enemy","var(--fire)","Enemies"],pact:["Pact or bond","var(--pact)","Pacts and bonds"],love:["Romance","var(--love)","Romance"],member:["Member","var(--brass)","Members"],mentor:["Mentor","var(--mute)","Mentors"],odd:["Complicated","var(--odd)","Complicated"],other:["Other","var(--soft)","Other"]};
const KIND={person:"People",place:"Places",faction:"Factions",item:"Items",power:"Powers",creature:"Creatures"};
const CKIND={played:"Campaign",solo:"Solo campaign",oneshot:"One-shot",future:"Future campaign",design:"Adventure design"};
/* A link to another world page that keeps ?world= */
/* One impact as HTML: "From → To: text", DM-only ones in a DM box */
const impactHTML=(i,tag="li")=>{const n=id=>C[id]?`<a href="${href(C[id].home||"campaign.html",C[id].home?"":id)}">${esc(C[id].name)}</a>`:esc(id);
 return `<${tag}${i.v=="dm"?' class="dm"':i.v=="idea"?' class="opt"':""}>${i.v=="dm"?"<b>DM only.</b> ":i.v=="idea"?"<b>Idea, never played.</b> ":""}${n(i.from)} → ${n(i.to)}: ${esc(i.t)}${(i.who||[]).length?` <span class="who">(${i.who.map(w=>E[w]?`<a href="${href("codex.html",w)}">${esc(E[w].name)}</a>`:esc(w)).join(", ")})</span>`:""}</${tag}>`};
const href=(page,id)=>page+location.search+(id?"#"+id:"");
/* A meme as a figure, a quote as a blockquote: the World page and the Memes page draw them alike. DM-only ones are marked. */
const campLink=id=>C[id]?`<a href="${href(C[id].home||"campaign.html",C[id].home?"":id)}">${esc(C[id].name)}</a>`:"";
const whoLink=id=>E[id]?`<a href="${href("codex.html",id)}">${esc(E[id].name)}</a>`:esc(id);
const memeHTML=(m,big)=>{const src="memes/"+m.file,meta=[campLink(m.c),(m.who||[]).map(whoLink).join(", ")].filter(Boolean).join(" · ");
 return `<figure class="meme${big?" big":""}${m.v=="dm"?" dm":""}" data-c="${esc(m.c||"")}"><a class="pic" href="${esc(src)}"><img src="${esc(src)}" alt="${esc(m.title||"A meme")}" loading="lazy"></a><figcaption>${m.v=="dm"?"<b>DM only.</b> ":""}${esc(m.title||"")}${meta?`<span class="meta">${meta}</span>`:""}${m.warn?`<span class="warn">Check before showing players: ${esc(m.warn)}.</span>`:""}</figcaption></figure>`};
const quoteHTML=q=>`<blockquote class="quote${q.v=="dm"?" dm":""}"><p>${q.v=="dm"?"<b>DM only.</b> ":""}“${esc(q.t)}”</p><footer>${whoLink(q.who)}${C[q.c]?`, ${campLink(q.c)}`:""}${q.s?`, ${esc(q.s)}`:""}</footer></blockquote>`;
const triviaHTML=x=>`<p class="dyk${x.v=="dm"?" dm":""}"><b>Did you know?</b> ${x.v=="dm"?"<b>DM only.</b> ":""}${esc(x.t)}${x.c||(x.who||[]).length?` <span class="meta">(${[campLink(x.c),...(x.who||[]).map(whoLink)].filter(Boolean).join(", ")})</span>`:""}</p>`;
const deedsOf=(id,c)=>deeds.filter(x=>x.who==id&&(!c||x.c==c));
const deedHTML=(x,camp)=>`<li class="deed${x.v=="dm"?" dm":""}"><b>${x.v=="dm"?"DM only. ":""}${esc(x.t)}</b>${x.why?` <span>${esc(x.why)}</span>`:""}${camp||x.s?` <small>(${[camp?campLink(x.c):"",esc(x.s||"")].filter(Boolean).join(", ")})</small>`:""}</li>`;
const profilesOf=(id,c)=>profiles.filter(x=>x.who==id&&(!c||x.c==c));
const profileHTML=(x,camp)=>`<p class="profile${x.v=="dm"?" dm":""}">${camp?`<b>${esc(C[x.c]?C[x.c].name:x.c)}.</b> `:""}${x.v=="dm"?"DM only. ":""}${esc(x.t)}</p>`;
/* A character sheet laid out like the printed 5e one. sheet {who,c,v,asof (or from: where it comes from),name,cls,race,bg,align?,xp?,pb,ab:{str..cha},abn?:{ability: note},saves:[ability],sb?:bonus to every save,sk:{skill:1 proficient|2 expertise},ac,acn?:note,init,speed,hp:[now,max],hd,langs,coin?,atk:[[name,to hit,damage]],cast?:ability,slots?:[per level],spells?:[[level,[[name,prepared]]]],feats,gear,trait,ideal,bond,flaw,notes?}. Modifiers, saves, skills and passive Perception are worked out here. */
const ABIL={str:"Strength",dex:"Dexterity",con:"Constitution",int:"Intelligence",wis:"Wisdom",cha:"Charisma"};
const SKILL={acr:["Acrobatics","dex"],ani:["Animal Handling","wis"],arc:["Arcana","int"],ath:["Athletics","str"],dec:["Deception","cha"],his:["History","int"],ins:["Insight","wis"],itm:["Intimidation","cha"],inv:["Investigation","int"],med:["Medicine","wis"],nat:["Nature","int"],prc:["Perception","wis"],prf:["Performance","cha"],per:["Persuasion","cha"],rel:["Religion","int"],slt:["Sleight of Hand","dex"],ste:["Stealth","dex"],sur:["Survival","wis"]};
const sheetOf=(id,c)=>sheets.find(x=>x.who==id&&(!c||x.c==c));
const sheetHTML=x=>{const sg=n=>(n<0?"\u2212":"+")+Math.abs(n),mod=k=>Math.floor((x.ab[k]-10)/2),sk=x.sk||{},sv=x.saves||[];
 const box=(h,b,c="")=>b?`<section class="csb ${c}"><h4>${h}</h4>${b}</section>`:"",p=t=>t?`<p>${esc(t).replace(/\n/g,"<br>")}</p>`:"";
 const row=(n,l,v,s)=>`<li><i class="dot${n==2?" two":n?" on":""}"></i><b>${sg(v)}</b> <span>${l}${s?` <small>${s}</small>`:""}</span>${n?`<span class="vh"> (${n==2?"expertise":"proficient"})</span>`:""}</li>`;
 const stat=(l,v,s)=>`<div><b>${v}</b><span>${l}</span>${s?`<small>${esc(s)}</small>`:""}</div>`;
 return `<div class="csheet"><p class="csnote"><b>DM only.</b> ${x.from?esc(x.from):`From Foundry, saved ${esc(x.asof)}.`}</p>
<header class="cshead"><div class="csname">${esc(x.name)}</div><dl>${[["Class and level",x.cls],["Race",x.race],["Background",x.bg],["Alignment",x.align],["Experience",x.xp&&x.xp.toLocaleString("en")]].filter(r=>r[1]).map(r=>`<div><dd>${esc(r[1])}</dd><dt>${r[0]}</dt></div>`).join("")}</dl></header>
<div class="csgrid"><div class="csabs">${Object.entries(ABIL).map(([k,l])=>`<div class="csab" data-ab="${k}"><span>${l}</span><b>${sg(mod(k))}</b><i>${x.ab[k]}</i>${x.abn&&x.abn[k]?`<small>${esc(x.abn[k])}</small>`:""}</div>`).join("")}</div>
<div class="cscol"><p class="cspb"><b>${sg(x.pb)}</b> Proficiency bonus</p>${box("Saving throws",`<ul class="csrows">${Object.entries(ABIL).map(([k,l])=>row(sv.includes(k)?1:0,l,mod(k)+(sv.includes(k)?x.pb:0)+(x.sb||0))).join("")}</ul>`)}
${box("Skills",`<ul class="csrows skills">${Object.entries(SKILL).map(([k,[l,a]])=>row(sk[k]||0,l,mod(a)+x.pb*(sk[k]||0),a[0].toUpperCase()+a.slice(1))).join("")}</ul><p class="cskey"><i class="dot on"></i> proficient <i class="dot two"></i> expertise</p>`)}
<p class="cspb"><b>${10+mod("wis")+x.pb*(sk.prc||0)}</b> Passive Perception</p></div>
<div class="cscol"><div class="cscombat">${stat("Armour class",x.ac,x.acn)+stat("Initiative",sg(x.init))+stat("Speed",x.speed+" ft")+stat("Hit points",`${x.hp[0]} / ${x.hp[1]}`)+stat("Hit dice",esc(x.hd))}</div>
${box("Attacks",(x.atk||[]).length?`<table><thead><tr><th>Name</th><th>Hit</th><th>Damage</th></tr></thead><tbody>${x.atk.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`:"")}
${box("Personality traits",p(x.trait))+box("Ideals",p(x.ideal))+box("Bonds",p(x.bond))+box("Flaws",p(x.flaw))}</div></div>
${box("Spells",(x.spells||[]).length?`${x.cast?`<div class="cscombat cast">${stat("Spellcasting ability",ABIL[x.cast])+stat("Save DC",8+x.pb+mod(x.cast))+stat("Spell attack",sg(x.pb+mod(x.cast)))}</div>`:""}<div class="csspells">${x.spells.map(([n,l])=>`<div><h5>${n?"Level "+n:"Cantrips"}${n&&(x.slots||[])[n-1]?` <small>${x.slots[n-1]} slot${x.slots[n-1]>1?"s":""}</small>`:""}</h5><ul>${l.map(([s,r])=>`<li${r?' class="prep"':""}>${esc(s)}</li>`).join("")}</ul></div>`).join("")}</div>${x.spells.some(l=>l[1].some(s=>s[1]))?`<p class="cskey"><i class="dot on"></i> prepared</p>`:""}`:"")}
<div class="cstwo">${box("Features and traits",`<ul class="cslist">${(x.feats||[]).map(f=>`<li>${esc(f)}</li>`).join("")}</ul>`)}${box("Equipment",`${x.coin?`<p><b>${esc(x.coin)}</b></p>`:""}<ul class="cslist">${(x.gear||[]).map(f=>`<li>${esc(f)}</li>`).join("")}</ul>`)}</div>
${box("Languages",p((x.langs||[]).join(", ")))}${box("Journal and notes",p(x.notes))}</div>`};
const api={from:"",C,S,E,table,memes,quotes,trivia,triviaHTML,deeds,deedsOf,deedHTML,profiles,galleries,scenes,profilesOf,profileHTML,sheets,sheetOf,sheetHTML,dayNumber,ofDay,order,timeline,rules,impacts,storylines,bridges,add,facts,byCampaign,npcsHTML,impactsFor,impactHTML,memeHTML,quoteHTML,ready,fire,esc,href,KIND,CKIND,TIES};return api;
})();
