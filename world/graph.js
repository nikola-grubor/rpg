/* The character graph shared by the world map poster and the World page's numbers: every in-world person, power and creature
   with a connection, which campaigns they belong to, and one line per connected pair. buildGraph(WORLD) -> {nodes, edges, camps}. */
/* Spoilers (DM, 17.12.2026): finished campaigns show everything; Avernus hides these connections. */
const SECRET=[["sylvia","valindra"]];
const KINDS=new Set(["person","power","creature"]);
const norm=s=>String(s||"").normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\(.*?\)/g,"").replace(/^the /,"").replace(/[^a-z]/g,"");
const short=s=>String(s).replace(/\s*\(.*?\)\s*/g," ").trim();

/* The entries that are a campaign's player characters, matched by name with its party list: the same name, or one name with
   more words after the other ("Nympa", "Nympa Kor Nadzidzi"), so "Ash" is not "Ashara" and "Xhorace" not "Xhorace's uncle". */
const words=s=>String(s||"").normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\(.*?\)/g,"").replace(/^the /,"").trim().split(/\s+/).map(w=>w.replace(/[^a-z'’]/g,"").replace(/[’]/g,"'"));
function partyOf(W,c){
  const out=new Set();
  for(const p of W.C[c].party||[])for(const alias of p.name.split(/, later |, then /)){
    const a=words(alias);if(norm(alias).length<3)continue;
    for(const e of Object.values(W.E))if(KINDS.has(e.kind)){const n=words(e.name),k=Math.min(a.length,n.length);if(norm(e.name)==norm(alias)||(n.slice(0,k).join(" ")==a.slice(0,k).join(" ")&&norm(n.slice(0,k).join("")).length>=3))out.add(e.id)}
  }
  return [...out];
}

/* One campaign's map: everything in it that has a connection made in that campaign (its own file), one edge per pair.
   {nodes:[{id,name,kind,pc}], edges:[{a,b,ties:[{type,why}]}]}. Connections made in another campaign stay off it. */
function campaignGraph(W,c){
  const inside=new Set(W.byCampaign(c).map(e=>e.id)),pairs=new Map();
  for(const id of inside)for(const t of W.E[id].ties){
    if(t.c!=c||t.to==id||!inside.has(t.to))continue;
    const k=[id,t.to].sort().join("|");if(!pairs.has(k))pairs.set(k,{a:id,b:t.to,ties:[]});
    const p=pairs.get(k);if(!p.ties.some(o=>o.type==t.type&&o.why==t.why))p.ties.push({type:t.type,why:t.why});
  }
  for(const p of pairs.values()){ /* a bare repeat of a connection that is explained elsewhere adds nothing */
    const rich=p.ties.filter(t=>t.why||(t.type&&!p.ties.some(o=>o!=t&&o.type==t.type&&o.why)));
    if(rich.length)p.ties=rich}
  const edges=[...pairs.values()],linked=new Set(edges.flatMap(e=>[e.a,e.b])),pcs=new Set(partyOf(W,c));
  return {nodes:[...linked].map(id=>({id,name:short(W.E[id].name||id),kind:W.E[id].kind,pc:pcs.has(id)})),edges};
}

/* The graph: who is on the poster, which campaigns they belong to, and one line per connected pair. */
function buildGraph(W){
  const inWorld=W.order.filter(c=>W.C[c].inWorld&&["played","solo"].includes(W.C[c].kind));
  const pcs=new Set(typeof AV!="undefined"?AV.N.filter(n=>n[2]=="pc").map(n=>n[0]):[]);
  const camps={};
  for(const e of Object.values(W.E)){
    if(!KINDS.has(e.kind))continue;
    const seen=e.facts.filter(f=>f.v=="seen").map(f=>f.c),dm=e.facts.filter(f=>f.v=="dm").map(f=>f.c);
    camps[e.id]=new Set((seen.length?seen:dm).filter(c=>inWorld.includes(c)));
    if(/^PC\b/.test(e.role||""))pcs.add(e.id);
  }
  /* party lists make old player characters PCs of their campaign */
  for(const c of inWorld)for(const id of partyOf(W,c)){camps[id].add(c);pcs.add(id)}
  const secret=new Set(SECRET.map(p=>p.slice().sort().join("|"))),seenPair=new Set(),edges=[];
  for(const e of Object.values(W.E)){
    if(!camps[e.id]||!camps[e.id].size)continue;
    for(const [to,type,why] of e.links){
      if(/^DM only/.test(why||""))continue; /* never on a player-facing page */
      if(!camps[to]||!camps[to].size||to==e.id)continue;
      const k=[e.id,to].sort().join("|");if(seenPair.has(k)||secret.has(k))continue;seenPair.add(k);
      const cross=![...camps[e.id]].some(c=>camps[to].has(c));
      edges.push({a:e.id,b:to,type:type||"",cross});
    }
  }
  const linked=new Set(edges.flatMap(x=>[x.a,x.b]));
  const nodes=[...linked].map(id=>({id,name:short(W.E[id].name||id),pc:pcs.has(id),camps:inWorld.filter(c=>camps[id].has(c))}));
  return {nodes,edges,camps:inWorld.filter(c=>nodes.some(n=>n.camps.includes(c)))};
}

/* What fits on the poster: player characters, everyone in Avernus, whoever is in more than one campaign, and whoever has
   at least `min` connections; then everyone left needs a connection to someone else on it. The World page counts them all. */
function posterGraph(W,min=4){
  const G=buildGraph(W),deg={};
  for(const e of G.edges){deg[e.a]=(deg[e.a]||0)+1;deg[e.b]=(deg[e.b]||0)+1}
  const on=new Set(G.nodes.filter(n=>n.pc||n.camps.length>1||n.camps.includes("avernus")||deg[n.id]>=min).map(n=>n.id));
  for(const n of G.nodes)if(n.pc&&!G.edges.some(e=>(e.a==n.id&&on.has(e.b))||(e.b==n.id&&on.has(e.a)))) /* never a player character alone */
    for(const e of G.edges)if(e.a==n.id||e.b==n.id)on.add(e.a==n.id?e.b:e.a);
  const edges=G.edges.filter(e=>on.has(e.a)&&on.has(e.b)),linked=new Set(edges.flatMap(e=>[e.a,e.b]));
  const nodes=G.nodes.filter(n=>linked.has(n.id));
  return {nodes,edges,camps:G.camps.filter(c=>nodes.some(n=>n.camps.includes(c)))};
}
