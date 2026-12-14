import { LANGUAGE_KEY } from "@/i18n/languageKey";

/**
 * Runs in <head>, before anything is drawn. When Hindi is saved it marks the
 * page as Hindi, and <html data-intro="wait"> keeps the logo in front until the
 * page has changed to it (Intro.tsx). Should the app not start within 6 seconds,
 * the cover lifts anyway.
 */
export const introScript = `(function(d){try{if(localStorage.getItem(${JSON.stringify(LANGUAGE_KEY)})!=="hi")return}catch(e){return}
d.lang="hi";d.dataset.intro="wait";
setTimeout(function(){if(d.dataset.intro==="wait")d.dataset.intro="lift"},6000)})(document.documentElement)`;
