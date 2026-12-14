/** sessionStorage key: the page being left dropped the curtain, so the next one lifts it. */
export const CURTAIN_KEY = "orvann-curtain";

/**
 * Runs in <head> before the page paints: a page reached through the curtain opens with it
 * still down (html.curtain-in), and CSS lifts it at once (PageCurtain.module.css).
 */
export const curtainScript = `try{if(sessionStorage.getItem("${CURTAIN_KEY}")){sessionStorage.removeItem("${CURTAIN_KEY}");document.documentElement.classList.add("curtain-in")}}catch(e){}`;
