/* Avernus in the codex, player version: the people the players know (AV.N in the player avernus-data.js) become codex
   entries, with the summary the DM approved for the players as their one seen fact (or, until there is one, their
   approved role line, so the world map and the codex count them as part of Avernus and draw their connections). */
WORLD.bridges.push(()=>{
  if(typeof AV=="undefined"||!WORLD.C.avernus)return;
  WORLD.from="avernus";const links={};
  for(const [a,b,type,why] of AV.E){(links[a]=links[a]||[]).push([b,type,why]);(links[b]=links[b]||[]).push([a,type,why])}
  WORLD.add({entries:AV.N.map(([id,name,group,role,summary])=>({id,name,kind:group=="power"?"power":"person",role,av:id,
    facts:summary||role?[{t:summary||role,v:"seen",c:"avernus"}]:[],links:links[id]||[]}))});
});
