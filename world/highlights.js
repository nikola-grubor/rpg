/* A campaign's overview: its party with achievement titles, and the campaign in numbers, all worked out from the codex.
   campaignHighlights(WORLD, campaignId) -> {party:[{name,cls,player,id,initials,title,line,won,stat,value}], numbers:[{n,label,href?}]}
   Needs graph.js (campaignGraph, words, norm, KINDS). Design: docs/archive/2026-12-17-campaign-overview-design.md.
   A stat is won by whoever holds its highest value outright, at least 2 (a tie or a single one wins nothing); each member gets at most one won title, taking
   the stats in ORDER; a member who wins nothing takes the title of their strongest stat that nobody holds yet, with the bare number. */
const HIGHLIGHT=(()=>{
const ORDER=["ties","sessions","enemies","allies","odd","campaigns","facts","family","pact","love"];
/* [achievement name, what winning it means, unit, unit for one] */
const GENERIC={
 ties:["Spider at the Heart of the Web","Most connected","ties","tie"],
 sessions:["The Ever-Present","In the most sessions","sessions","session"],
 enemies:["Bane of a Hundred Foes","Most enemies","enemies","enemy"],
 allies:["Friend of Many Banners","Most allies","allies","ally"],
 odd:["Knot of Fate","Most complicated ties","complicated ties","complicated tie"],
 campaigns:["Walker Between Worlds","Travelled furthest","campaigns","campaign"],
 facts:["Legend of the Age","Most written about","tales told","tale told"],
 family:["Keeper of the Bloodline","Most family ties","family ties","family tie"],
 pact:["The Oathbound","Most pacts and bonds","pacts and bonds","pact or bond"],
 love:["Heartbreaker","Most romances","romances","romance"]};
/* Each campaign's own names, where it has enough to tell */
const NAMES={
 toa:{ties:"Talk of Port Nyanzaru",sessions:"Never Left the Jungle",enemies:"Bane of Omu",allies:"Friend of the Merchant Princes",odd:"Tangled in the Vines",campaigns:"Walker of the Astral Sea",facts:"Legend of the Soulmonger",family:"Blood of Chult",pact:"Sworn Before the Nine Gods",love:"Heart of the Jungle"},
 oota:{ties:"Talk of the Underdark",sessions:"Long Walker of the Underdark",enemies:"Demonbane",allies:"Friend in the Dark",odd:"Lost in the Labyrinth",campaigns:"Walker Beyond the Abyss",facts:"Legend of Menzoberranzan",family:"Blood of the Deep",pact:"Bound in Shadow",love:"Lover in the Dark"},
 frostmaiden:{ties:"Heart of Ten-Towns",sessions:"Endured the Endless Night",enemies:"Bane of the Frostmaiden",allies:"Hearth-Friend of the North",odd:"Caught in the Rime",campaigns:"Wanderer Beyond the Spine",facts:"Saga of Icewind Dale",family:"Blood of the North",pact:"Sworn Under Auril's Sky",love:"Warmth in the Long Winter"}};
const initials=s=>String(s).replace(/\(.*?\)/g,"").split(/,|\//)[0].trim().split(/\s+/).filter(w=>/^[\p{L}]/u.test(w)).slice(0,2).map(w=>w[0].toUpperCase()).join("");
const plural=(n,st)=>n+" "+(n==1?GENERIC[st][3]:GENERIC[st][2]);

/* A party member's codex entry: their own id, or the same name matching as partyOf (graph.js), within this campaign, PCs first */
function entryOf(W,cid,p){
 if(p.id&&W.E[p.id])return W.E[p.id];
 const inside=W.byCampaign(cid).filter(e=>KINDS.has(e.kind)),hits=[];
 for(const alias of p.name.split(/, later |, then /)){const a=words(alias);if(norm(alias).length<3)continue;
  for(const e of inside){const n=words(e.name),k=Math.min(a.length,n.length);
   if(norm(e.name)==norm(alias)||(n.slice(0,k).join(" ")==a.slice(0,k).join(" ")&&norm(n.slice(0,k).join("")).length>=3))hits.push(e)}
  if(hits.length)break}
 return hits.find(e=>/^PC\b/.test(e.role||""))||hits[0]||null}

function campaignHighlights(W,cid){
 const c=W.C[cid];if(!c)return{party:[],numbers:[]};
 const G=campaignGraph(W,cid),S=W.S[cid]||[];
 const deg={},typed={};
 for(const e of G.edges)for(const id of[e.a,e.b]){deg[id]=(deg[id]||0)+1;const t=typed[id]=typed[id]||{};for(const ty of new Set(e.ties.map(x=>x.type)))t[ty]=(t[ty]||0)+1}
 const named=(e,name)=>{const keys=new Set([words(name)[0],words(e?e.name:name)[0]].filter(w=>w&&w.length>=3));
  if(!keys.size)return 0;const re=new RegExp("\\b("+[...keys].map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")\\b","i");
  return S.filter(s=>re.test([s.title,s.text,s.more].filter(Boolean).join(" ").normalize("NFKD").replace(/[\u0300-\u036f]/g,""))).length};
 const party=(c.party||[]).map(p=>{const e=entryOf(W,cid,p),id=e&&e.id,t=(id&&typed[id])||{};
  const stats=e?{ties:deg[id]||0,sessions:named(e,p.name),enemies:t.enemy||0,allies:t.ally||0,odd:t.odd||0,
   campaigns:e.campaigns.filter(x=>W.C[x]&&W.C[x].inWorld).length>1?e.campaigns.filter(x=>W.C[x]&&W.C[x].inWorld).length:0,
   facts:e.facts.filter(f=>f.c==cid).length+e.notes.filter(n=>n.c==cid).length,family:t.family||0,pact:t.pact||0,love:t.love||0}:{};
  return{name:p.name,cls:p.cls||"",player:p.player||"",id:id||null,initials:initials(p.name),stats,title:"",line:"",won:false,stat:"",value:0}});
 const names=Object.assign({},...ORDER.map(s=>({[s]:(NAMES[cid]&&NAMES[cid][s])||GENERIC[s][0]})));
 const taken=new Set(),max={};
 for(const s of ORDER)max[s]=Math.max(0,...party.map(m=>m.stats[s]||0));
 const say=(m,s,won)=>{const v=m.stats[s];m.title=names[s];m.stat=s;m.value=v;m.won=won;taken.add(s);
  const num=s=="sessions"?`named in ${v} of ${S.length}`:plural(v,s);
  m.line=won?`${GENERIC[s][1]}: ${num}`:num[0].toUpperCase()+num.slice(1)};
 /* Won outright: the stats in order, each to its sole leader if they have no title yet */
 for(const s of ORDER){if(max[s]<2)continue;const top=party.filter(m=>(m.stats[s]||0)==max[s]);
  if(top.length==1&&!top[0].title)say(top[0],s,true)}
 /* Everyone else: their strongest stat nobody holds yet, against the leader */
 for(const m of party){if(m.title)continue;
  const best=ORDER.filter(s=>!taken.has(s)&&(m.stats[s]||0)>0).sort((a,b)=>m.stats[b]/max[b]-m.stats[a]/max[a]||ORDER.indexOf(a)-ORDER.indexOf(b))[0];
  if(best)say(m,best,false)}
 /* The campaign in numbers; a zero or unknown is left out */
 const pcs=new Set(party.map(m=>m.id).filter(Boolean)),yrs=(c.played||[]).filter(Boolean).map(d=>d.slice(0,4));
 const outside=G.nodes.filter(n=>!pcs.has(n.id)&&!n.pc&&KINDS.has(n.kind)).sort((a,b)=>(deg[b.id]||0)-(deg[a.id]||0))[0];
 const numbers=[
  S.length&&{n:String(S.length),label:"sessions written up"},
  yrs.length&&{n:yrs[0]==yrs[yrs.length-1]?yrs[0]:yrs[0]+"–"+yrs[yrs.length-1],label:"at the table"},
  W.byCampaign(cid).length&&{n:String(W.byCampaign(cid).length),label:"people, places and things in the codex"},
  G.edges.length&&{n:String(G.edges.length),label:"connections on its map"},
  W.impactsFor(cid).length&&{n:String(W.impactsFor(cid).length),label:"ties to other campaigns"},
  outside&&deg[outside.id]&&{n:String(deg[outside.id]),label:"connections for "+W.E[outside.id].name+", the most connected outside the party",href:outside.id}
 ].filter(Boolean);
 return{party,numbers}}
return{campaignHighlights,GENERIC,NAMES,ORDER};
})();
const campaignHighlights=HIGHLIGHT.campaignHighlights;
