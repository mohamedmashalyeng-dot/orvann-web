// Runs after `next build` (see package.json). Next builds every route of a static export, so
// a hidden part is taken out of out/ here, using the same switches as the site
// (flags.showWork and flags.showWorkPage in src/config/site.ts). public/.htaccess then sends
// its URLs home.
import { existsSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const out = fileURLToPath(new URL("../out/", import.meta.url));
const folders = ["en/our-projects", "ar/our-projects"].map((dir) => join(out, dir)).filter((dir) => existsSync(dir));

if (process.env.ORVANN_SHOW_WORK === "false") {
  for (const folder of folders) rmSync(folder, { recursive: true, force: true });
  console.log("Our Work is hidden: removed its pages from out/ (unset ORVANN_SHOW_WORK to publish it).");
} else if (process.env.ORVANN_SHOW_WORK_PAGE !== "true") {
  // The Our Work page alone: the files of its own folder, not the case studies in folders below.
  for (const folder of folders) {
    for (const entry of readdirSync(folder, { withFileTypes: true })) {
      if (entry.isFile()) rmSync(join(folder, entry.name));
    }
  }
  console.log("The Our Work page is hidden: removed it from out/, its case studies stay (ORVANN_SHOW_WORK_PAGE=true publishes it).");
}
