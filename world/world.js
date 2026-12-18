/* The world codex: every campaign in one world. Data files call WORLD.add(<JSON>); load.js loads each campaign's file in order, then WORLD.ready fires.
   Campaign {id,name,kind,inWorld,file?,system?,years?,played?,party?,summary,outcome?,src}; session {code,date,title,text,v};
   entry {id,name,kind,role,av?,facts:[{t,v,c}],notes?:[{h?,t,v,c}],links:[[id,type,why]],src}; session.more is a longer account.
   impact {from,to,t,v,who:[entry ids]}: how one campaign shaped another. storyline {id,name,t,v,steps:[{c,t,v,who}]}: one thread followed across campaigns, in order. table {since,story}: when the group started playing, and what came before this world. daily.js (beside campaigns.js) adds memes [{id,file,title,c,who,v}] (images in site/memes/) and quotes [{t,who,c,s?,v}]; ofDay picks one a day. An entry's ties are its connections as each file gave them ({to,type,why,c}); from is the campaign whose file is loading (load.js sets it), so a campaign's map shows only its own. bridges: functions load.js runs after the files, before ready (avernus-bridge.js). v is "seen" (players saw it), "dm" (DM only) or "idea" (never played). */
const WORLD=(()=>{
const C={},S={},E={},table={},memes=[],quotes=[],trivia=[],deeds=[],profiles=[],order=[],timeline=[],rules=[],impacts=[],storylines=[],bridges=[];let done=false;const waiting=[];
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
  memes.push(...(d.memes||[]));quotes.push(...(d.quotes||[]));trivia.push(...(d.trivia||[]));deeds.push(...(d.deeds||[]));profiles.push(...(d.profiles||[]));
}
/* One pick a day from the date alone (local midnight to midnight), the same for everyone. Each run through the list is shuffled anew, so nothing repeats until everything has had its day. */
function dayNumber(d=new Date()){return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)}
function ofDay(list,d=new Date()){const n=list.length;if(!n)return null;const day=dayNumber(d),run=Math.floor(day/n);
  let s=run*2654435761>>>0;const rnd=()=>{s=s+0x6D2B79F5>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
  const p=[...list.keys()];for(let i=n-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[p[i],p[j]]=[p[j],p[i]]}
  return list[p[day%n]]}
function facts(e,{v,c}={}){return e.facts.filter(f=>(!v||f.v==v)&&(!c||f.c==c))}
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
const api={from:"",C,S,E,table,memes,quotes,trivia,triviaHTML,deeds,deedsOf,deedHTML,profiles,profilesOf,profileHTML,dayNumber,ofDay,order,timeline,rules,impacts,storylines,bridges,add,facts,byCampaign,impactsFor,impactHTML,memeHTML,quoteHTML,ready,fire,esc,href,KIND,CKIND,TIES};return api;
})();
