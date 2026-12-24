/* Campaign emblems: small line drawings made for this site, keyed by campaign id. Drawn in currentColor, 48x48.
   Used by the World page's row of campaigns and its story lines. A campaign without one simply shows none. */
const EMBLEMS=(()=>{
const svg=body=>`<svg class="emblem" viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" overflow="visible" aria-hidden="true">${body}</svg>`;
return{
 /* Rise of Tiamat: five heads on five necks */
 rot:svg(`<path d="M24 40Q18.7 32.7 8.4 31.0M24 40Q20.7 28.5 13.1 18.6M24 40Q24.0 28.0 24.0 16.0M24 40Q27.3 28.5 34.9 18.6M24 40Q29.3 32.7 39.6 31.0"/><circle cx="6.9" cy="30.8" r="2.8" fill="currentColor" stroke="none"/><circle cx="12.2" cy="17.4" r="2.8" fill="currentColor" stroke="none"/><circle cx="24.0" cy="14.5" r="2.8" fill="currentColor" stroke="none"/><circle cx="35.8" cy="17.4" r="2.8" fill="currentColor" stroke="none"/><circle cx="41.1" cy="30.8" r="2.8" fill="currentColor" stroke="none"/><path d="M5.0 29.0L1.1 26.1M4.5 31.8L-0.1 33.2M12.0 14.8L11.1 10.1M9.7 16.5L5.4 14.5M25.4 12.3L27.6 8.0M22.6 12.3L20.4 8.0M38.3 16.5L42.6 14.5M36.0 14.8L36.9 10.1M43.5 31.8L48.1 33.2M43.0 29.0L46.9 26.1" stroke-width="1.6"/><path d="M13 46c1-5 6-7 11-7s10 2 11 7"/>`),
 /* Out of the Abyss: a drow spider */
 oota:svg(`<circle cx="24" cy="28" r="6"/><circle cx="24" cy="18" r="3.5"/><path d="M19 25l-7-6-4 2M19 28h-9l-5-4M19 31l-7 5-3 6M20 34l-4 6v4M29 25l7-6 4 2M29 28h9l5-4M29 31l7 5 3 6M28 34l4 6v4"/>`),
 /* Storm King's Thunder: a giant's rune in a ring */
 skt:svg(`<circle cx="24" cy="24" r="20"/><path d="M24 9v30M24 19l-9-7M24 19l9-7M24 29l-8 8M24 29l8 8"/>`),
 /* Princes of the Apocalypse: the four elements */
 pota:svg(`<path d="M13 5l8 14H5zM35 19l-8-14h16zM13 43l8-14H5zM8 37h10M35 29l-8 14h16zM30 35h10"/><circle cx="24" cy="24" r="2"/>`),
 /* Tomb of Annihilation: a skull */
 toa:svg(`<path d="M12 30c-3-4-4-8-4-11C8 10 15 4 24 4s16 6 16 15c0 3-1 7-4 11v7H12z"/><circle cx="18" cy="21" r="4"/><circle cx="30" cy="21" r="4"/><path d="M24 26l-2 4h4zM18 37v6h12v-6M22 37v6M26 37v6"/>`),
 /* Rhyme of the Frostmaiden: a snowflake */
 frostmaiden:svg(`<path d="M24 24L24.0 4.0M24.0 11.0L20.5 7.5M24.0 11.0L27.5 7.5M24.0 17.0L21.5 14.5M24.0 17.0L26.5 14.5M24 24L6.7 14.0M12.7 17.5L7.9 18.8M12.7 17.5L11.4 12.7M17.9 20.5L14.6 21.4M17.9 20.5L17.0 17.1M24 24L6.7 34.0M12.7 30.5L11.4 35.3M12.7 30.5L7.9 29.2M17.9 27.5L17.0 30.9M17.9 27.5L14.6 26.6M24 24L24.0 44.0M24.0 37.0L27.5 40.5M24.0 37.0L20.5 40.5M24.0 31.0L26.5 33.5M24.0 31.0L21.5 33.5M24 24L41.3 34.0M35.3 30.5L40.1 29.2M35.3 30.5L36.6 35.3M30.1 27.5L33.4 26.6M30.1 27.5L31.0 30.9M24 24L41.3 14.0M35.3 17.5L36.6 12.7M35.3 17.5L40.1 18.8M30.1 20.5L31.0 17.1M30.1 20.5L33.4 21.4"/>`),
 /* Descent into Avernus: the eclipse over the fallen city */
 avernus:svg(`<circle cx="24" cy="15" r="8"/><circle cx="24" cy="15" r="12" stroke-dasharray="2 4"/><path d="M4 44v-7h5v-5h5v8h5v-5h5v-6h5v8h5v-4h5v11z"/>`),
 /* Sea of Swords: a ship under sail */
 swords:svg(`<path d="M6 33h36l-6 9H12zM24 33V5M24 8c9 3 12 10 12 19H24M24 12c-7 3-10 8-11 15h11M4 46q5-4 10 0t10 0 10 0 10 0"/>`),
 /* Explorer's Guild: a compass */
 explorers:svg(`<circle cx="24" cy="24" r="19"/><path d="M32 16l-5 11-11 5 5-11zM24 5v4M24 39v4M5 24h4M39 24h4"/>`),
 /* Scoundrels of Baldur's Gate: a dagger */
 scoundrels:svg(`<path d="M24 45l-5-9V19h10v17zM24 19v18M12 19h24M24 19V8M21 8a3 3 0 1 1 6 0"/>`),
 /* Arabian Nights: a lamp and its smoke */
 arabian:svg(`<path d="M5 25c5 0 8 2 10 5 2-4 6-6 11-6s9 3 10 6c4-1 6-4 6-7M15 30c1 6 5 9 11 9s9-4 10-9M20 44h12M24 39v5M23 24c0-3 6-3 6 0M26 18c-5-4 5-6 0-13"/>`)
}})();
