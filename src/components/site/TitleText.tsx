import { titleEnding } from "@/lib/headline";

/** A title's text closing on ORVANN's blue square, like the titles of the page files. */
export function TitleText({ children }: { children: string }) {
  const { text, square } = titleEnding(children);
  return (
    <>
      {text}
      {square && <span className="dot" aria-hidden="true" />}
    </>
  );
}
