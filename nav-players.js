/* The player site's menu: loaded right after nav.js. Avernus gets only the pages the players have. The World is the
   front page (the build copies world.html to index.html), so the top row stays as nav.js draws it. */
Nav.SECTIONS.avernus=[["history","The story so far","avernus-history.html"],["party","Party","avernus-party.html"],["people","People","avernus-characters.html"],["threads","Open questions","avernus-threads.html"]];
if(document.readyState!="loading")Nav.draw();
