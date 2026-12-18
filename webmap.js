/* The connection map drawn on the Avernus People page and on each campaign's page.
   WebMap(svg,{nodes:[{name,pc,color}],edges:[{a,b,ties:[{type}]}],types:{key:[label,color]},on:{key:shown?},height?,onPick}) -> {show(i),destroy()}
   a and b are positions in nodes. An edge is drawn in the colour of its first shown tie and hidden when none is shown. */
function WebMap(svg,{nodes,edges,types,on,height,onPick}){
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let sel=0;
/* Layout: everyone repels, connections pull, player characters sit near the middle. The same data always gives the same picture. */
const P=nodes.map((n,i)=>{const a=i*2.39996,r=n.pc?.15:.35+.5*((i*37)%100)/100;return{x:Math.cos(a)*r,y:Math.sin(a)*r}});
for(let it=0;it<700;it++){
const t=Math.max(.05,1-it/700),F=P.map(()=>({x:0,y:0}));
for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){
let dx=P[i].x-P[j].x,dy=P[i].y-P[j].y,d2=Math.max(dx*dx+dy*dy,1e-4),f=.0016/d2,d=Math.sqrt(d2);
F[i].x+=f*dx/d;F[i].y+=f*dy/d;F[j].x-=f*dx/d;F[j].y-=f*dy/d}
for(const{a,b}of edges){let dx=P[b].x-P[a].x,dy=P[b].y-P[a].y,d=Math.sqrt(dx*dx+dy*dy)||1e-3,f=(d-.22)*.06;
F[a].x+=f*dx/d;F[a].y+=f*dy/d;F[b].x-=f*dx/d;F[b].y-=f*dy/d}
P.forEach((p,i)=>{const g=nodes[i].pc?.05:.012;F[i].x-=p.x*g;F[i].y-=p.y*g;
const m=Math.hypot(F[i].x,F[i].y),cap=.03*t;const s=m>cap?cap/m:1;p.x+=F[i].x*s;p.y+=F[i].y*s})}
let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
/* A big map bunches up in the middle: move everyone halfway to an even spread, keeping their order left to right and top to bottom. */
if(P.length>70)for(const k of['x','y']){const o=P.map((p,i)=>i).sort((a,b)=>P[a][k]-P[b][k]),lo=P[o[0]][k],span=P[o[o.length-1]][k]-lo||1;
const to=[];o.forEach((i,r)=>to[i]=.35*(P[i][k]-lo)/span+.65*r/(o.length-1));P.forEach((p,i)=>p[k]=to[i])}
P.forEach(p=>{x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);y0=Math.min(y0,p.y);y1=Math.max(y1,p.y)});

const shown=e=>e.ties.find(t=>on[t.type]);
function draw(){
const w=svg.clientWidth||800,h=height?height(w):Math.max(520,Math.min(820,w*.8)),pad=w<560?46:70;
svg.setAttribute('viewBox',`0 0 ${w} ${h}`);svg.style.height=h+'px';
const X=p=>pad+(p.x-x0)/((x1-x0)||1)*(w-2*pad),Y=p=>pad*.6+(p.y-y0)/((y1-y0)||1)*(h-1.2*pad);
const E=edges.filter(shown),near=new Set([sel]);E.forEach(e=>{if(e.a==sel||e.b==sel){near.add(e.a);near.add(e.b)}});
const lines=E.map(e=>{const a=P[e.a],b=P[e.b],t=shown(e).type;
return`<line x1="${X(a)}" y1="${Y(a)}" x2="${X(b)}" y2="${Y(b)}" stroke="${types[t][1]}" class="${e.a==sel||e.b==sel?'hi':'dim'}" ${t=='odd'?'stroke-dasharray="5 4"':''}/>`}).join('');
const dots=nodes.map((n,i)=>{const p=P[i],r=n.pc?14:i==sel?10:7,small=w<560&&!n.pc&&!near.has(i);
return`<g class="n ${n.pc?'pc':''} ${near.has(i)?'':'dim'}" data-i="${i}" tabindex="0" role="button" aria-label="${esc(n.name)}"><circle cx="${X(p)}" cy="${Y(p)}" r="${r}" fill="${n.color}" ${i==sel?'stroke="#fff" stroke-width="3"':''}/>${small?'':`<text x="${X(p)}" y="${Y(p)+r+15}" text-anchor="middle">${esc(n.name)}</text>`}</g>`}).join('');
svg.innerHTML=lines+dots;placeLabels(w,h);
}
/* Names: each visible one goes in the first free spot around its dot (below, above, right, left, then corners and further out),
   so names don't sit on each other or on another dot. The selected person and the PCs choose first. */
let LAB=null;
function placeLabels(w,h){
const gs=[...svg.querySelectorAll('.n')].filter(g=>{const t=g.querySelector('text');return t&&getComputedStyle(t).display!='none'});
const dots=[...svg.querySelectorAll('.n')].filter(g=>!g.classList.contains('dim')||g.classList.contains('pc')).map(g=>{const c=g.querySelector('circle');return{g,x:+c.getAttribute('cx'),y:+c.getAttribute('cy'),r:+c.getAttribute('r')}});
const placed=[],ord=g=>+g.dataset.i==sel?0:g.classList.contains('pc')?1:2;
gs.sort((a,b)=>ord(a)-ord(b));
LAB={w,h,dots,placed};
for(const g of gs)placed.push(spot(g))}
/* Put one name in the cheapest spot around its dot, given the names already placed; returns its box. */
function spot(g){const{w,h,dots,placed}=LAB,pad=3,ov=(a,b)=>Math.max(0,Math.min(a.r,b.r)-Math.max(a.l,b.l))*Math.max(0,Math.min(a.b,b.b)-Math.max(a.t,b.t));
const c=g.querySelector('circle'),t=g.querySelector('text'),x=+c.getAttribute('cx'),y=+c.getAttribute('cy'),r=+c.getAttribute('r');
const bb=t.getBBox(),bw=bb.width,bh=bb.height,up=+t.getAttribute('y')-bb.y;
/* Rings of spots: right next to the dot first, then one to four lines further out. */
const C=[];for(const k of[0,1,2,3,4]){const o=k*bh*.9,q=r*.75+o*.7;
C.push([x-bw/2,y+r+2+o],[x-bw/2,y-r-2-bh-o],[x+r+5+o,y-bh/2],[x-r-5-bw-o,y-bh/2],[x+q+2,y+q],[x-q-2-bw,y+q],[x+q+2,y-q-bh],[x-q-2-bw,y-q-bh],
[x+r+5+o,y+bh*.45],[x+r+5+o,y-bh*1.45],[x-r-5-bw-o,y+bh*.45],[x-r-5-bw-o,y-bh*1.45])}
let best=null;
const attempt=([l,tp])=>{const box={l:l-pad,t:tp-pad/2,r:l+bw+pad,b:tp+bh+pad/2};
let cost=0;if(box.l<0||box.t<0||box.r>w||box.b>h)cost+=1e6;
for(const p of placed)cost+=ov(box,p)*10;
for(const d of dots)if(d.g!==g)cost+=ov(box,{l:d.x-d.r-2,t:d.y-d.r-2,r:d.x+d.r+2,b:d.y+d.r+2})*10;
if(!best||cost<best.cost)best={cost,l,tp,box};return cost==0};
/* In a crowd where every usual spot is taken, sweep circles around the dot. */
if(!C.some(attempt)){const S=[];for(let d=r+8;d<r+120;d+=8)for(let k=0;k<16;k++){const a=k*Math.PI/8,cx=Math.cos(a),cy=Math.sin(a);S.push([x+cx*d+(cx-1)*bw/2,y+cy*d+(cy-1)*bh/2])}S.some(attempt)}
t.setAttribute('text-anchor','start');t.setAttribute('x',best.l);t.setAttribute('y',best.tp+up);return best.box}
/* A name shown only while pointed at (or focused) also finds a free spot, without moving the others. */
function peek(e){const g=e.target.closest&&e.target.closest('.n.dim:not(.pc)');if(!g||!LAB)return;const t=g.querySelector('text');if(!t)return;
if(getComputedStyle(t).display=='none')t.style.display='inline';spot(g)}
function unpeek(e){const g=e.target.closest&&e.target.closest('.n'),t=g&&g.querySelector('text');if(t)t.style.display=''}
svg.addEventListener('pointerover',peek);svg.addEventListener('focusin',peek);svg.addEventListener('pointerout',unpeek);svg.addEventListener('focusout',unpeek);
svg.addEventListener('click',e=>{const g=e.target.closest('.n');if(g)onPick(+g.dataset.i)});
svg.addEventListener('keydown',e=>{const g=e.target.closest('.n');if(g&&(e.key=='Enter'||e.key==' ')){e.preventDefault();const i=+g.dataset.i;onPick(i);const now=svg.querySelector(`.n[data-i="${i}"]`);if(now)now.focus({preventScroll:true})}});
const ro=new ResizeObserver(draw);ro.observe(svg);
return{show(i){sel=i;draw()},destroy(){ro.disconnect()}};
}
