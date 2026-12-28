/* Scenes: wide pictures of moments from play (world/scenes.js), on a campaign's page and beside their session.
   Uses the full-screen view of gallery.js.
     Scenes.of(W, campaign)          its scenes that have a picture; one marked wait has none yet
     Scenes.mount({el, sw?, list})   the cards; sw is the button that shows DM-only scenes (off on every page load)
     Scenes.beside(el, list)         a small picture in each session: in the part marked [data-code] with the scene's session.
                                     Call it again after redrawing the sessions. DM-only scenes never show there.
   A picture that can't be loaded is left out. */
const Scenes=(()=>{
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const of=(W,c)=>W.scenes.filter(s=>s.c==c&&!s.wait);
const person=s=>({id:s.id,name:s.title,line:[s.s,s.line].filter(Boolean).join(" · ")});
function card(s,cls,inner,all){const b=document.createElement("button");b.type="button";b.className=cls+(s.v=="dm"?" unmet":"");b.dataset.id=s.id;b.person=person(s);
 b.innerHTML=`<span class="frame"><img alt=""></span>${inner}`;const img=b.querySelector("img");img.src=`scenes/${s.id}.jpg`;
 b.onclick=()=>{const l=all();Gallery.show(l,l.indexOf(b),{wide:true})};return b}
function mount({el,sw,list}){let on=false;const me=el.mounted={};
 const draw=()=>{el.textContent="";for(const s of list){if(s.v=="dm"&&!on)continue;
  const b=card(s,"scard",`<span class="gname">${esc(s.title)}</span>${s.s||s.v=="dm"?`<span class="gline">${esc([s.s,s.v=="dm"?"DM only":""].filter(Boolean).join(" · "))}</span>`:""}<span class="sline">${esc(s.line)}</span>`,()=>[...el.children]);
  b.querySelector("img").onerror=()=>b.remove();el.appendChild(b)}};
 const set=v=>{on=v;if(sw)sw.setAttribute("aria-pressed",on);draw()};
 if(sw){sw.type="button";sw.textContent="Show DM-only scenes";sw.hidden=!list.some(s=>s.v=="dm");sw.onclick=()=>set(!on);
  addEventListener("pageshow",e=>{if(e.persisted&&el.mounted===me)set(false)})}
 set(false)}
function beside(el,list){for(const s of [...list].reverse()){if(s.v=="dm"||!s.s)continue;
 const at=[...el.querySelectorAll("[data-code]")].find(x=>x.dataset.code==s.s);if(!at)continue;
 const b=card(s,"sthumb",`<span class="vh">See the scene: ${esc(s.title)}</span>`,()=>[...el.querySelectorAll(".sthumb")]);b.title=s.title;
 b.querySelector("img").onerror=()=>b.remove();at.classList.add("hasscene");at.prepend(b)}}
return{of,mount,beside}})();
