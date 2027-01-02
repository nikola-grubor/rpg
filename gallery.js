/* A gallery of people: large portraits in groups, and a full-screen view of one person for showing at the table.
   Gallery.mount({el, sw?, groups, link?, onSwitch?, h?}):
     el      where the groups go
     sw      a button that shows people the party hasn't met (off on every page load; hidden when there are none)
     groups  [{name?, who:[{id, name, line, quote, met?, src:[pictures to try, best first]}]}]
     link    {text, href(id), open?(id)}: a small link in the full-screen view; open() handles it on the same page
     h       the tag of the group headings ("h2")
     onSwitch(on)  for a page that hides more than cards; with it, the switch always shows
   Gallery.show(cards, i, {wide}) opens the full-screen view on cards of your own (scenes.js): each has an img and .person {id, name, line, quote?}.
   Gallery.groups(AV) gives the groups from AV.GALLERY, with names and pictures. People with no picture are listed by name.
   A person's "later" {pic, name, line, quote} is a second card for what may still happen: always behind the switch, and never on the player site.
   Only the picture, name, line and quote are ever shown. */
const Gallery=(()=>{
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* Avernus portraits first, then the other campaigns' */
const CAMPS=["avernus","frostmaiden","toa","pota"],pics=id=>CAMPS.flatMap(c=>[`portraits/${c}/${id}.jpg`,`portraits/${c}/${id}.png`]);
const groups=AV=>(AV.GALLERY.groups||AV.GALLERY).map(g=>({name:g.name,who:g.who.flatMap(w=>[{...w,name:w.name||AV.byId[w.id][1],src:pics(w.id)},...(w.later?[{...w.later,id:w.id,met:false,src:pics(w.later.pic)}]:[])])}));
let box=null;
/* The full-screen view: one <dialog> for the page. cards: the group's cards, as they are on the page now. */
function dialog(){if(box)return box;const d=document.createElement("dialog");d.className="show";d.setAttribute("aria-label","Portrait");
d.innerHTML='<button type="button" class="x" aria-label="Close">Close</button><button type="button" class="go prev" aria-label="Previous">‹</button><figure><span class="frame"><img alt=""></span><figcaption tabindex="-1" autofocus aria-live="polite"><p class="gname"></p><p class="gline"></p><blockquote class="gquote"></blockquote><p class="more"></p></figcaption></figure><button type="button" class="go next" aria-label="Next">›</button>';
document.body.appendChild(d);
const $=s=>d.querySelector(s);box={d,cards:[],i:0,link:null,live:false};
const draw=()=>{const c=box.cards[box.i],p=c.person;$("img").src=c.querySelector("img").src;$(".gname").textContent=p.name;$(".gline").textContent=p.line;$(".gquote").textContent=p.quote?"“"+p.quote+"”":"";$(".gquote").hidden=!p.quote;
$(".more").innerHTML=box.link?`<a href="${esc(box.link.href(p.id))}">${esc(box.link.text)}</a>`:"";d.querySelectorAll(".go").forEach(b=>b.hidden=box.cards.length<2);d.scrollTop=0};
const go=n=>{box.i=(box.i+n+box.cards.length)%box.cards.length;draw()};
box.open=(cards,i,link,wide=false)=>{Object.assign(box,{cards,i,link,live:true});d.classList.toggle("wide",wide);d.setAttribute("aria-label",wide?"Scene":"Portrait");draw();d.showModal()};
/* Closing puts the focus back on the card of the person shown, unless a link leads elsewhere */
const shut=(focus=true)=>{if(!box.live)return;box.live=false;if(d.open)d.close();if(focus)box.cards[box.i].focus()};box.shut=shut;
$(".x").onclick=()=>shut();$(".prev").onclick=()=>go(-1);$(".next").onclick=()=>go(1);
d.addEventListener("keydown",e=>{if(e.key=="ArrowRight")go(1);else if(e.key=="ArrowLeft")go(-1);else if(e.key=="Escape")shut();else return;e.preventDefault()});
let at=null;d.addEventListener("touchstart",e=>{at=e.touches.length==1?e.touches[0]:null},{passive:true});
d.addEventListener("touchend",e=>{if(!at)return;const t=e.changedTouches[0],x=t.clientX-at.clientX,y=t.clientY-at.clientY;at=null;if(Math.abs(x)>50&&Math.abs(x)>1.5*Math.abs(y))go(x<0?1:-1)});
$(".more").addEventListener("click",e=>{const a=e.target.closest("a");if(!a||!box.link.open||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();shut(false);box.link.open(box.cards[box.i].person.id)});
d.addEventListener("close",()=>{if(!d.open)shut()}); // closed by the browser: a phone's back button
return box}
function mount({el,sw,groups,link,onSwitch,h="h2"}){let on=false;const me=el.mounted={};
const draw=()=>{el.textContent="";
for(const g of groups){const who=g.who.filter(p=>on||p.met!==false);if(!who.length)continue;
const s=document.createElement("section");s.innerHTML=(g.name?`<${h}>${esc(g.name)}</${h}>`:"")+'<div class="gcards"></div><ul class="gnames" hidden></ul>';el.appendChild(s);
const cards=s.querySelector(".gcards"),names=s.querySelector(".gnames");
const nameOnly=p=>{const li=document.createElement("li");li.textContent=p.name;li.n=who.indexOf(p);names.insertBefore(li,[...names.children].find(x=>x.n>li.n)||null);names.hidden=false;cards.hidden=!cards.children.length};
for(const p of who){if(!p.src.length){nameOnly(p);continue}
const b=document.createElement("button");b.type="button";b.className="gcard"+(p.met===false?" unmet":"");b.dataset.id=p.id;b.person=p;
b.innerHTML=`<span class="frame"><img alt=""></span><span class="gname">${esc(p.name)}</span><span class="gline">${esc(p.line)}</span><span class="gquote">“${esc(p.quote)}”</span>`;
const img=b.querySelector("img");let n=0;img.onerror=()=>{if(++n<p.src.length)img.src=p.src[n];else{p.src=[];b.remove();nameOnly(p)}};
img.onload=()=>{p.src=[p.src[n]];n=0}; // remembered, so the switch redraws without trying the others again
img.src=p.src[0];
b.onclick=()=>{const all=[...cards.children];dialog().open(all,all.indexOf(b),link)};
cards.appendChild(b)}
cards.hidden=!cards.children.length}};
const set=v=>{on=v;if(sw)sw.setAttribute("aria-pressed",on);draw();if(onSwitch)onSwitch(on)};
if(sw){sw.type="button";sw.textContent="Show people they haven't met";sw.hidden=!onSwitch&&!groups.some(g=>g.who.some(p=>p.met===false));sw.onclick=()=>set(!on);
/* Back and forward can bring a page back as it was left: the switch is off then too */
addEventListener("pageshow",e=>{if(e.persisted&&el.mounted===me)set(false)})}
set(false)}
/* A campaign's gallery (world/galleries.js): the full 3:4 picture first, <id>-full.jpg, then the round one; someone with neither borrows a picture from another campaign they are in */
const ofCampaign=(W,c)=>((W.galleries.find(g=>g.c==c)||{}).groups||[]).map(g=>({name:g.name,who:g.people.filter(p=>W.E[p.id]).map(p=>({...p,name:p.name||W.E[p.id].name,met:p.v=="seen",src:[...new Set([c,...W.E[p.id].campaigns])].flatMap(k=>["-full.jpg",".jpg",".png"].map(x=>`portraits/${k}/${p.id}${x}`))}))}));
const show=(cards,i,{wide}={})=>dialog().open(cards,i,null,wide);
return{mount,groups,ofCampaign,show}})();
