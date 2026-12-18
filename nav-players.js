/* The player site's menu: loaded right after nav.js. Avernus gets only the pages the players have, and Home leads the top row. */
Nav.SECTIONS.avernus=[["history","The story so far","avernus-history.html"],["party","Party","avernus-party.html"],["people","People","avernus-characters.html"],["threads","Open questions","avernus-threads.html"]];
Nav.TOP.unshift(["home","Home","index.html"]);
if(document.readyState!="loading")Nav.draw();
