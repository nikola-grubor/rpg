/* The player site's menu: loaded right after nav.js. Avernus gets only the pages the players have, and the home page,
   "Our table", is the brand at the start of the top row, with The World as an ordinary link after it. */
Nav.SECTIONS.avernus=[["history","The story so far","avernus-history.html"],["party","Party","avernus-party.html"],["people","People","avernus-characters.html"],["threads","Open questions","avernus-threads.html"]];
Nav.TOP.splice(0,Nav.TOP.length,["home","Our table","index.html","home"],["world","The World","world.html"],...Nav.TOP.filter(t=>t[0]!="world"));
if(document.readyState!="loading")Nav.draw();
