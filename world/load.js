/* Loads every campaign file named in campaigns.js (from the same folder as campaigns.js), one after another, then daily.js (the memes and quotes), deeds.js (achievements) and profiles.js (short character profiles), if they are there, then fires WORLD.ready. Works from a file or the local server. */
(()=>{
const list=document.querySelector('script[src$="campaigns.js"]');
const base=list?list.src.replace(/campaigns\.js.*$/,""):"world/";
const files=WORLD.order.filter(id=>WORLD.C[id].file);
let i=0;
function next(){
  const extra=["daily.js","deeds.js","profiles.js","galleries.js","scenes.js"];
  if(i>=files.length&&i<files.length+extra.length){const s=document.createElement("script");WORLD.from="";s.src=base+extra[i++-files.length];s.onload=s.onerror=next;return document.head.appendChild(s)}
  if(i>=files.length+extra.length){WORLD.bridges.forEach(f=>f());return WORLD.fire()}
  const s=document.createElement("script");WORLD.from=files[i++];s.src=base+WORLD.C[WORLD.from].file;
  s.onload=next;s.onerror=()=>{console.error("world: could not load "+s.src);next()};
  document.head.appendChild(s);
}
next();
})();
