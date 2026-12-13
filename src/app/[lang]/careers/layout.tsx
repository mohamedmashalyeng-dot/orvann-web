import { contentFor, type LangParams } from "@/content/server";
import "@/styles/tokens.css";
import "../../globals.css";

/**
 * Careers is a standalone page in the earlier site's styles (tokens.css, globals.css): its
 * application form keeps them, and it has no header or footer, only its skip link.
 */
export default async function CareersLayout({ children, params }: Readonly<{ children: React.ReactNode }> & LangParams) {
  const content = await contentFor(params);
  return (
    <>
      <a id="skip-link" className="skip-link" href="#main">
        {content.a11y.skipToContent}
      </a>
      {children}
    </>
  );
}
