/* Starts a world page: loads the campaign list and the loader. ?world=<folder>/ points a page at other data (the tests use it); only relative folders are allowed. */
(()=>{
const q=new URLSearchParams(location.search).get("world");
const base=q&&/^[\w.\/-]+\/$/.test(q)&&!/^\//.test(q)?q:"world/";
document.write('<script src="'+base+'campaigns.js"><\/script><script src="world/load.js"><\/script>');
})();
