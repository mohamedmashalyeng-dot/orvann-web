/**
 * The launch intro (components/layout/LaunchIntro): the first page of a visit opens on a
 * flight from Cairo to the UAE that lands on "Coming soon", then lifts away.
 */

/** Set once the intro has played in this tab, so it plays once per visit. */
export const INTRO_STORAGE_KEY = "orvann-intro";

/**
 * Runs in <head> before first paint. On a visit's first page, unless the visitor asks for
 * reduced motion, it sets data-intro="play" on <html>: the intro shows, the page scrolls no
 * further and its own entrances wait behind it (globals.css). The intro's CSS keeps the
 * time: when its lift starts, data-intro becomes "leave" and the page enters as it lifts;
 * when the lift ends the attribute goes. Skip (the button or Escape) switches to "skip",
 * which lifts it at once. Without JavaScript nothing is set and the intro never shows; if
 * the intro is missing or its animation events never come, everything is cleared anyway.
 */
export const introScript = `(function(){try{
var d=document.documentElement,k="${INTRO_STORAGE_KEY}";
if(sessionStorage.getItem(k)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
sessionStorage.setItem(k,"1");
d.dataset.intro="play";
var offs=[],timer;
var end=function(){clearTimeout(timer);delete d.dataset.intro;offs.forEach(function(off){off()})};
var on=function(type,fn){document.addEventListener(type,fn);offs.push(function(){document.removeEventListener(type,fn)})};
var own=function(e){return e.target.hasAttribute&&e.target.hasAttribute("data-launch-intro")};
var skip=function(){if(d.dataset.intro==="play")d.dataset.intro="skip"};
on("animationstart",function(e){if(own(e)&&d.dataset.intro==="play")d.dataset.intro="leave"});
on("animationend",function(e){if(own(e))end()});
on("click",function(e){if(e.target.closest&&e.target.closest("[data-intro-skip]"))skip()});
on("keydown",function(e){if(e.key==="Escape")skip()});
on("DOMContentLoaded",function(){if(!document.querySelector("[data-launch-intro]"))end()});
timer=setTimeout(end,10000);
}catch(e){}})();`;
