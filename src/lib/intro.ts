/**
 * When should the home intro play?
 *  - Someone arrives at the site from outside (clicks our link, types the address)  → play
 *  - A reload, after being away (no activity) for longer than AWAY_LIMIT_MS          → play
 *  - A reload while they've been active recently                                     → skip
 *  - Moving between pages inside the site (no full page load)                        → never
 */
export const LAST_ACTIVE_KEY = "kannamundayil-last-active";
export const AWAY_LIMIT_MS = 30 * 60 * 1000; // 30 minutes

/**
 * Tiny script that runs in <head> before the page paints. It decides whether the intro
 * should play on this load, hides it via a class when not, and leaves the decision on
 * window.__kmShowIntro for the IntroSplash component.
 */
export function introDecisionScript() {
    return `try{
var K=${JSON.stringify(LAST_ACTIVE_KEY)},MAX=${AWAY_LIMIT_MS},now=Date.now();
var last=+localStorage.getItem(K)||0;
var nav=performance.getEntriesByType?performance.getEntriesByType("navigation")[0]:null;
var type=nav?nav.type:"navigate";
var ext=!document.referrer||new URL(document.referrer).origin!==location.origin;
var show=(type==="navigate"&&ext)||(now-last>MAX);
window.__kmShowIntro=show;
if(!show)document.documentElement.classList.add("intro-skip");
localStorage.setItem(K,String(now));
}catch(e){window.__kmShowIntro=true}`;
}
