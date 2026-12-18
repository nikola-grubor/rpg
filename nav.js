/* The site menu, drawn into <nav class="site" data-campaign="<id>" data-page="<page>"> on every page.
   Top row, the same everywhere and in the base colours: The World · Codex · Campaigns (a dropdown) · Now playing.
   Second row, only inside a campaign and in its skin: the campaign's name, then its sections.
   Avernus's sections are its own pages; any other campaign's are the sections of campaign.html, which scroll without
   touching the hash (the hash names the campaign). campaign.html calls Nav.draw({campaign,page}) whenever it redraws.
   Campaign names come from WORLD (world/world.js + world/campaigns.js); without them the dropdown links to the World page.
   The player build overrides SECTIONS.avernus and TOP. */
const Nav=(()=>{
const NOW="avernus",SHORT={avernus:"Avernus"};
const TOP=[["world","The World","world.html","home"],["codex","Codex","codex.html"],["memes","Memes","memes.html"]];
const SECTIONS={avernus:[["history","The story so far","avernus-history.html"],["party","Party","avernus-party.html"],["people","People","avernus-characters.html"],["threads","Open questions","avernus-threads.html"]]};
/* Sections of campaign.html: [page, label, section id]. A section is left out when its campaign has nothing there. */
const GENERIC=[["overview","Overview","top"],["connections","Connections","mapband"],["sessions","Sessions","sessband"],["people","People","peopleband"],["ties","Ties to other campaigns","tiesband"]];
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* Keep ?world= (the tests point world pages at sample data) */
const q=()=>/[?&]world=/.test(location.search)?location.search:"";
const W=()=>typeof WORLD!="undefined"&&WORLD.order&&WORLD.order.length?WORLD:null;
const nameOf=id=>{const w=W();return SHORT[id]||(w&&w.C[id]?w.C[id].name:id)};
const campHref=id=>{const w=W(),c=w&&w.C[id];return c&&c.home?c.home:"campaign.html"+q()+"#"+id};
const cur=(on)=>on?' aria-current="page"':"";
function hasSection(cid,sec){const w=W();if(sec=="top"||sec=="tiesband")return true;
 const el=document.getElementById(sec);if(!el||el.hidden)return false;
 if(sec=="sessband")return !!(w&&(w.S[cid]||[]).length);
 if(sec=="peopleband")return !!(w&&w.byCampaign(cid).length);
 return true}
function menu(campaign){const w=W();
 if(!w)return`<a href="world.html#inworld">Campaigns</a>`;
 /* Played in the world, played outside it, then not played yet (future campaigns and designs), as on the World page */
 const played=i=>["played","solo","oneshot"].includes(w.C[i].kind),ids=w.order;
 const groups=[["In the world",ids.filter(i=>played(i)&&w.C[i].inWorld)],["Outside the world",ids.filter(i=>played(i)&&!w.C[i].inWorld)],["Not played yet",ids.filter(i=>!played(i))]].filter(g=>g[1].length);
 const li=i=>`<li><a href="${esc(campHref(i))}"${cur(i==campaign)}>${esc(w.C[i].name)}</a></li>`;
 return`<details class="camps"><summary>Campaigns</summary><div class="menu">${groups.map(([h,l])=>`<p class="grp">${h}</p><ul>${l.map(li).join("")}</ul>`).join("")}</div></details>`}
function draw(opts){const nav=document.querySelector("nav.site");if(!nav)return;
 const o=opts||{campaign:nav.dataset.campaign||"",page:nav.dataset.page||""},c=o.campaign;
 if(opts){if(c)nav.dataset.campaign=c;else delete nav.dataset.campaign;nav.dataset.page=o.page||""}
 const top=TOP.map(([p,l,h,cls])=>`<a${cls?` class="${cls}"`:""} href="${h+q()}"${cur(!c&&o.page==p)}>${esc(l)}</a>`).join("")+menu(c)+
  (NOW?`<a class="now" href="${esc(campHref(NOW))}">Now playing: <b>${esc(nameOf(NOW))}</b></a>`:"");
 let row="";
 if(c){const own=SECTIONS[c];
  const links=own?own.map(([p,l,h])=>`<a href="${h}"${cur(o.page==p)}>${esc(l)}</a>`):
   GENERIC.filter(([,,sec])=>hasSection(c,sec)).map(([p,l,sec])=>`<a href="#${esc(c)}" data-sec="${sec}"${cur(o.page==p)}>${esc(l)}</a>`);
  const home=own?own[0][2]:"campaign.html"+q()+"#"+c;
  row=`<div class="camprow" data-campaign="${esc(c)}"><a class="camp" href="${esc(home)}">${esc(nameOf(c))}</a>${links.join("")}</div>`}
 nav.innerHTML=`<div class="toprow">${top}</div>${row}`}
/* Section links on campaign.html scroll without changing the hash */
document.addEventListener("click",e=>{const a=e.target.closest("nav.site a[data-sec]");
 if(a){e.preventDefault();const sec=a.dataset.sec;if(sec=="top")scrollTo(0,0);else{const el=document.getElementById(sec);if(el)el.scrollIntoView()}
  document.querySelectorAll("nav.site a[data-sec]").forEach(x=>x==a?x.setAttribute("aria-current","page"):x.removeAttribute("aria-current"));return}
 /* A click outside the open dropdown closes it */
 document.querySelectorAll("nav.site details.camps[open]").forEach(d=>{if(!d.contains(e.target))d.open=false})});
document.addEventListener("keydown",e=>{if(e.key!="Escape")return;const d=document.querySelector("nav.site details.camps[open]");if(d){d.open=false;d.querySelector("summary").focus()}});
if(document.readyState=="loading")document.addEventListener("DOMContentLoaded",()=>draw());else draw();
return{draw,NOW,SHORT,TOP,SECTIONS,GENERIC};
})();
