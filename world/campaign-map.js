/* One campaign's connection map with its side panel, drawn from the codex (campaignGraph in graph.js) by webmap.js.
   CampaignMap(box,WORLD,campaignId) fills box and returns {destroy()}, or null when the campaign has no connections. */
function CampaignMap(box,W,cid){
const {nodes,edges}=campaignGraph(W,cid),esc=W.esc;
if(!edges.length){box.innerHTML="";return null}
const TY=W.TIES;
const KIND={pc:["Player characters","var(--brass)"],person:["People","var(--kin)"],power:["Powers","var(--blood)"],creature:["Creatures","var(--foe)"],faction:["Factions","var(--pact)"],place:["Places","#6d8fe6"],item:["Items","var(--soft)"]};
const at=Object.fromEntries(nodes.map((n,i)=>[n.id,i])),kind=n=>n.pc?"pc":n.kind;
const links=edges.map(e=>({a:at[e.a],b:at[e.b],ties:e.ties.map(t=>({type:TY[t.type]?t.type:"other",name:t.type,why:t.why}))}));
const used=Object.keys(TY).filter(k=>links.some(e=>e.ties.some(t=>t.type==k))),on=Object.fromEntries(used.map(k=>[k,true]));
const degree=i=>links.filter(e=>e.a==i||e.b==i).length;
let sel=nodes.reduce((best,n,i)=>degree(i)>degree(best)?i:best,0);
box.innerHTML=`<div class="tools"><input type="search" placeholder="Find someone or something" aria-label="Find on the map" list="mapnames"><datalist id="mapnames">${nodes.map(n=>`<option value="${esc(n.name)}">`).join("")}</datalist>
<div class="types" role="group" aria-label="Show connection types">${used.map(k=>`<button data-t="${k}" aria-pressed="true"><span class="sw" style="background:${TY[k][1]}"></span>${TY[k][0]}</button>`).join("")}</div></div>
<div class="stage"><div><div class="map"><svg role="group" aria-label="Map of connections"></svg></div>
<ul class="mapkey">${Object.keys(KIND).filter(k=>nodes.some(n=>kind(n)==k)).map(k=>`<li><i style="background:${KIND[k][1]}"></i>${KIND[k][0]}</li>`).join("")}</ul></div>
<aside aria-live="polite"></aside></div>`;
const $=s=>box.querySelector(s),panel=$("aside");
const web=WebMap($("svg"),{nodes:nodes.map(n=>({name:n.name,pc:n.pc,color:(KIND[kind(n)]||KIND.person)[1]})),edges:links,types:TY,on,
 height:w=>nodes.length>70?Math.max(720,Math.min(1000,w*1.15)):Math.max(nodes.length<15?400:520,Math.min(nodes.length<15?460:820,w*.8)),onPick:pick});
const fact=f=>f.v=="dm"?`<div class="dm"><b>DM only.</b> ${esc(f.t)}</div>`:f.v=="idea"?`<div class="opt"><b>Idea, never played.</b> ${esc(f.t)}</div>`:`<p>${esc(f.t)}</p>`;
const tie=t=>{const label=t.type=="other"?(t.name?t.name[0].toUpperCase()+t.name.slice(1):"Linked"):TY[t.type][0];
 return `<span><em style="color:${TY[t.type][1]}">${label}.</em> ${esc(t.why)}</span>`};
function info(){
 const n=nodes[sel],e=W.E[n.id],F=W.facts(e,{c:cid}),more=e.notes.some(x=>x.c==cid),else_=W.order.filter(c=>c!=cid&&e.campaigns.includes(c));
 const L=links.filter(x=>x.a==sel||x.b==sel).map(x=>({o:x.a==sel?x.b:x.a,ties:x.ties.filter(t=>on[t.type])})).filter(x=>x.ties.length);
 panel.innerHTML=`<h3>${esc(e.name)}</h3><div class="role">${esc(e.role||KIND[kind(n)]?.[0]||"")}</div>${F.map(fact).join("")}
<p class="more"><a href="${W.href("codex.html",n.id)}">${more?"Open in the codex, with in-depth notes":"Open in the codex"}</a></p>${else_.length?`<p class="at">Also in: ${else_.map(c=>esc(W.C[c].name)).join(", ")}</p>`:""}
<div class="k">${L.length} connection${L.length==1?"":"s"}${Object.values(on).every(Boolean)?"":" shown"}</div><ul>${L.map(x=>`<li><i style="background:${TY[x.ties[0].type][1]}"></i><div><button data-i="${x.o}">${esc(nodes[x.o].name)}</button>${x.ties.map(tie).join("")}</div></li>`).join("")}</ul>`;
 panel.scrollTop=0;
}
function pick(i){sel=i;web.show(i);info()}
panel.addEventListener("click",e=>{const b=e.target.closest("button[data-i]");if(b)pick(+b.dataset.i)});
$(".types").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const k=b.dataset.t;on[k]=!on[k];b.setAttribute("aria-pressed",on[k]);pick(sel)});
$("input").addEventListener("input",e=>{const k=e.target.value.trim().toLowerCase();if(k.length<2)return;
 const names=nodes.map(n=>[n.name.toLowerCase(),W.E[n.id].name.toLowerCase()]);let i=names.findIndex(a=>a.includes(k));if(i<0)i=names.findIndex(a=>a.some(x=>x.includes(k)));if(i>=0)pick(i)});
pick(sel);
return{destroy(){web.destroy();box.innerHTML=""}};
}
