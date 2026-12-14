/**
 * ORVANN's titles close on a small square in ORVANN blue, drawn by `.dot`
 * (src/styles/site/orvann-design.css). A title that asks or exclaims keeps its own mark.
 */

const OWN_MARK = /[?؟!]$/;
const SQUARE = '<span class="dot" aria-hidden="true"></span>';

/** The plain text of a bit of title markup, for looking at how it ends. */
const plain = (html: string) =>
  html
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .trim();

/** A title's own text without its closing full stop, and whether it takes the square. */
export function titleEnding(text: string): { text: string; square: boolean } {
  const trimmed = text.trimEnd();
  if (OWN_MARK.test(trimmed)) return { text, square: false };
  return { text: trimmed.endsWith(".") ? trimmed.slice(0, -1) : trimmed, square: true };
}

/** Every <h1> and <h2> of a page's HTML, closing on the square (or on its own ? or !). */
export function withTitleSquares(html: string) {
  return html.replace(/(<h[12]\b[^>]*>)([\s\S]*?)(<\/h[12]>)/g, (_, open: string, inner: string, close: string) => {
    let body = inner.trimEnd();
    if (OWN_MARK.test(plain(body))) return open + inner + close;
    // The reference wrote some full stops as <span>.</span>, others as a bare ".".
    if (body.endsWith("<span>.</span>")) body = body.slice(0, -"<span>.</span>".length);
    else if (body.endsWith('<span class="dot">.</span>')) body = body.slice(0, -'<span class="dot">.</span>'.length);
    else if (body.endsWith(".")) body = body.slice(0, -1);
    return open + body + SQUARE + close;
  });
}
