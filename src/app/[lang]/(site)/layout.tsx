import "@/styles/site";

/**
 * The site's pages. Each page renders its own frame (src/components/site/SiteShell): the
 * header marks the page's section and the frame's class depends on the page, as on ORVANN's
 * reference site. Standalone pages (Careers) sit outside this group and go without it.
 */
export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
