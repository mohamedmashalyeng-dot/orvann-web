// Release checks against the static export in out/. Run after `npm run build`:
//   npm test
// They read the exported HTML of every page in each built language — the files that are uploaded
// to the host — so they test exactly what ships.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";

const OUT = new URL("../out/", import.meta.url);
const read = (name) => {
  const url = new URL(name, OUT);
  assert.ok(existsSync(url), `${name} is missing — run "npm run build" first`);
  return readFileSync(url, "utf8");
};

/**
 * Every exported page, keyed by its public URL. English is built under /en/ and served at
 * the root by public/.htaccess ("en/services/index.html" → "/services/"); Arabic keeps its
 * prefix ("ar/services/index.html" → "/ar/services/"). The 404 pages are not site pages.
 */
const toPath = (file) => {
  const path = `/${file.replace(/index\.html$/, "")}`;
  return path.startsWith("/en/") ? path.slice("/en".length) : path;
};
const pages = new Map(
  readdirSync(OUT, { recursive: true })
    .map((file) => file.replaceAll("\\", "/"))
    .filter((file) => /^(en|ar)\/(.+\/)?index\.html$/.test(file) && !/^(en|ar)\/404\//.test(file))
    .map((file) => [toPath(file), { html: read(file), locale: file.split("/")[0] }]),
);
const localeOf = (path) => (path === "/ar/" || path.startsWith("/ar/") ? "ar" : "en");
// Arabic and Our Work can be switched off, and the Our Work page alone (flags in
// src/config/site.ts): the checks follow what was built, and make sure a hidden part leaves
// nothing behind.
const arabic = pages.has("/ar/");
const work = pages.has("/our-projects/tucano-2/");
const workPage = pages.has("/our-projects/");
const builtLocales = arabic ? ["en", "ar"] : ["en"];
const inBuiltLocales = (paths) => paths.filter((path) => arabic || localeOf(path) === "en");
// Standalone pages (outside src/app/[lang]/(site)) have no header, footer or launch intro.
const standalone = (path) => /^(\/ar)?\/careers\/$/.test(path);
const otherPath = (path) => (localeOf(path) === "ar" ? path.replace(/^\/ar/, "") || "/" : `/ar${path}`);

// Each solution's own page (serviceSlugs in src/content/index.ts) and the contact form topic
// its button chooses (serviceTopics there), by solution id.
const servicePages = {
  strategy: ["/services/business-strategy-development/", "strategy"],
  projects: ["/services/project-management-launch/", "launch"],
  marketing: ["/services/marketing-advertising/", "marketing"],
  digital: ["/services/software-digital-solutions/", "digital"],
  representation: ["/services/business-representation-brokerage/", "commercial"],
  supply: ["/services/import-export-supply/", "commercial"],
  ecommerce: ["/services/e-commerce/", "digital"],
  events: ["/services/exhibitions-conferences-events/", "unsure"],
  craft: ["/services/bespoke-craftsmanship/", "unsure"],
};
// Every solution's page shows a case study from it (src/content/pages/<lang>/services/).
const withCaseStudies = Object.keys(servicePages);

const text = (fragment) => fragment.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const decode = (value) => value.replace(/&amp;/g, "&");
/** Runs `check` on every page, naming the page in any failure. */
const eachPage = (check) => {
  for (const [path, { html, locale }] of pages) {
    try {
      check(html, path, locale);
    } catch (error) {
      error.message = `${path}: ${error.message}`;
      throw error;
    }
  }
};

test("the build contains every published page, in every published language", () => {
  const published = ["/", "/services/", ...Object.values(servicePages).map(([path]) => path), "/about-us/", "/careers/", "/contact-us/", "/privacy-policy/"];
  if (work) published.push("/our-projects/tucano-2/");
  if (workPage) published.push("/our-projects/");
  for (const path of published) {
    assert.ok(pages.has(path), `${path} was not prerendered`);
    if (arabic) assert.ok(pages.has(otherPath(path)), `${otherPath(path)} was not prerendered`);
  }
  for (const prefix of inBuiltLocales(["/our-projects/", "/ar/our-projects/"])) {
    const studies = [...pages.keys()].filter((path) => path.startsWith(prefix) && path !== prefix);
    // Each one is linked from the page of a solution it shows.
    assert.equal(studies.length, work ? 8 : 0, `${prefix}: expected ${work ? 8 : "no"} case studies`);
  }
  const english = [...pages.keys()].filter((path) => localeOf(path) === "en");
  const arabicPages = [...pages.keys()].filter((path) => localeOf(path) === "ar");
  assert.deepEqual(arabic ? english.map(otherPath).sort() : [], arabicPages.sort());
});

test("the archived company profile is neither built nor listed, and its address goes to About", () => {
  for (const path of inBuiltLocales(["/about-us/company-profile/", "/ar/about-us/company-profile/"])) {
    assert.ok(!pages.has(path), `${path} is archived but was built`);
  }
  assert.ok(!read("sitemap.xml").includes("/about-us/company-profile/"), "the sitemap lists the archived company profile");
  const htaccess = read(".htaccess");
  assert.ok(htaccess.includes("RewriteRule ^about-us/company-profile/?$ /about-us/ [R=302,L]"), "the company profile's address must go to About");
  assert.ok(htaccess.includes("RewriteRule ^ar/about-us/company-profile/?$ /ar/about-us/ [R=302,L]"), "the Arabic company profile's address must go to About");
  eachPage((html) => assert.ok(!/\/about-us\/company-profile\//.test(html), "links to the archived company profile"));
});

test("the hidden Our Work page is neither built, listed nor linked, its case studies still are, and its address goes home", () => {
  const htaccess = read(".htaccess");
  const rules = ["RewriteRule ^our-projects/?$ / [R=302,L]", "RewriteRule ^ar/our-projects/?$ /ar/ [R=302,L]"];
  if (workPage) {
    // Published again: its rules must go, or they would still send it home.
    for (const rule of rules) assert.ok(!htaccess.includes(rule), `the Our Work page is published, but .htaccess still has ${rule}`);
    return;
  }
  for (const rule of rules) assert.ok(htaccess.includes(rule), `the hidden Our Work page's address must go home: ${rule} is missing`);
  assert.ok(!/\/our-projects\/<\/loc>/.test(read("sitemap.xml")), "the sitemap lists the hidden Our Work page");
  // Anywhere in the page, the data for client components included ("/our-projects/" in JSON).
  eachPage((html) => assert.ok(!/\/our-projects\/(#[^"\\]*)?\\?"/.test(html), "links to the hidden Our Work page"));
  for (const prefix of inBuiltLocales(work ? ["/our-projects/", "/ar/our-projects/"] : [])) {
    for (const study of [...pages.keys()].filter((path) => path.startsWith(prefix) && path !== prefix)) {
      // From a page outside the case studies (each one's other-language version links to it too).
      const linked = [...pages].some(([path, { html }]) => !path.startsWith(prefix) && html.includes(`href="${study}"`));
      assert.ok(linked, `${study}: no page leads to this case study`);
    }
  }
});

test("pictures carry no captions: what each one shows is its alt text", () => {
  eachPage((html) => assert.ok(!/<figcaption\b/.test(html), "a picture has a caption"));
});

test("the supply page shows the products ORVANN supplied, the prayer beads without a name", () => {
  for (const path of inBuiltLocales(["/services/import-export-supply/", "/ar/services/import-export-supply/"])) {
    const strip = pages.get(path).html.match(/<div class="tucano-filmstrip"[\s\S]*?<\/div>/)?.[0] ?? "";
    for (const name of ["supply-amaris-keyring", "supply-prayer-beads-box", "supply-prayer-beads-detail"]) {
      assert.ok(strip.includes(`src="/assets/${name}.webp"`), `${path}: ${name} is not in its pictures`);
    }
  }
  eachPage((html) => assert.ok(!/supply-prayer-beads-(engraved|case)\.webp/.test(html), "shows the prayer beads engraved with a name"));
});

test("a hidden part leaves no links behind", () => {
  eachPage((html) => {
    // Anywhere in the page, the data for client components included, not only in links.
    if (!work) assert.ok(!/(\/ar)?\/our-projects\//.test(html), "links into the hidden Our Work pages");
    if (!arabic) assert.ok(!/hrefLang="ar"/.test(html), "links to the hidden Arabic site");
  });
});

test("every page declares its language and direction", () => {
  eachPage((html, path, locale) => {
    const tag = html.match(/<html\b[^>]*>/)?.[0] ?? "";
    assert.equal(locale, localeOf(path));
    assert.ok(tag.includes(`lang="${locale}"`), `expected lang="${locale}"`);
    assert.ok(tag.includes(`dir="${locale === "ar" ? "rtl" : "ltr"}"`), "wrong text direction");
  });
});

test("every page links to its other-language version and lists hreflang alternates", () => {
  eachPage((html, path) => {
    const other = otherPath(path);
    const switches = [...html.matchAll(/<a\b[^>]*hrefLang="(en|ar)"[^>]*>/g)].map(([tag]) => tag.match(/href="([^"]+)"/)[1]);
    if (arabic && !standalone(path)) assert.ok(switches.length > 0, "language switch missing");
    else assert.equal(switches.length, 0, "language switch to a hidden language");
    for (const href of switches) assert.equal(href, other, "language switch points at the wrong page");
    for (const locale of builtLocales) {
      assert.ok(new RegExp(`<link rel="alternate" hrefLang="${locale}" href="[^"]+"`).test(html), `hreflang ${locale} missing`);
    }
  });
});

test("every page has exactly one h1; the homepages carry the approved headline", () => {
  eachPage((html) => assert.equal([...html.matchAll(/<h1\b/g)].length, 1, "expected one h1"));
  const headline = (path) => text(pages.get(path).html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)[1]);
  assert.equal(headline("/"), "Your Growth Partner");
  if (arabic) assert.equal(headline("/ar/"), "شريكك في النمو والنجاح");
});

test("heading levels never skip", () => {
  eachPage((html) => {
    const levels = [...html.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
    levels.forEach((level, index) => {
      if (index > 0) assert.ok(level <= levels[index - 1] + 1, `h${levels[index - 1]} is followed by h${level}`);
    });
  });
});

test("every in-page link points at an element that exists", () => {
  eachPage((html) => {
    const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
    const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
    assert.ok(anchors.length > 0, "no in-page links found (the skip link should be one)");
    for (const anchor of anchors) assert.ok(ids.has(anchor), `#${anchor} has no matching id`);
  });
});

test("every link to a section of another page lands on an element that exists", () => {
  eachPage((html) => {
    for (const [, path, id] of html.matchAll(/\shref="(\/[^"#]*)#([^"]+)"/g)) {
      const target = pages.get(decode(path).split("?")[0]);
      assert.ok(target, `link to ${path}#${id} has no page`);
      assert.ok(target.html.includes(` id="${id}"`), `${path} has no #${id}`);
    }
  });
});

test("every internal link leads to a page that exists, in the page's own language", () => {
  const assets = /\.(png|jpe?g|webp|svg|ico|xml|txt|webmanifest)$/;
  eachPage((html, path) => {
    for (const [tag, href] of html.matchAll(/<a\b[^>]*\shref="(\/[^"]*)"[^>]*>/g)) {
      const target = decode(href).split(/[?#]/)[0];
      if (target.startsWith("/_next/") || assets.test(target)) continue;
      assert.ok(pages.has(target), `link to ${href} has no page`);
      // Only the language switch may cross languages.
      if (!/hrefLang=/.test(tag)) assert.equal(localeOf(target), localeOf(path), `link to ${href} leaves the language`);
    }
  });
});

test("contact channels are real, working link formats", () => {
  // Every site page's footer carries the email and phone; Contact adds WhatsApp.
  eachPage((html, path) => {
    if (standalone(path)) return;
    assert.ok(/href="mailto:info@orvann\.com"/.test(html), "email link missing");
    assert.ok(/href="tel:\+201097772331"/.test(html), "phone link missing");
  });
  for (const path of inBuiltLocales(["/contact-us/", "/ar/contact-us/"])) {
    assert.ok(/href="https:\/\/wa\.me\/201097772331"/.test(pages.get(path).html), `${path}: WhatsApp link missing`);
  }
});

test("the only forms are the project and careers forms, each posting to the handler that ships with it", () => {
  const handlers = { "/contact-us/": "/api/project.php", "/careers/": "/api/careers.php" };
  for (const handler of Object.values(handlers)) {
    assert.ok(existsSync(new URL(handler.slice(1), OUT)), `${handler.slice(1)} is missing from the export`);
  }
  let forms = 0;
  eachPage((html, path) => {
    for (const [tag] of html.matchAll(/<form\b[^>]*>/g)) {
      forms += 1;
      const page = path.replace(/^\/ar(?=\/)/, "");
      assert.ok(page in handlers, `a form outside the contact and careers pages: ${tag}`);
      assert.ok(tag.includes(` action="${handlers[page]}"`), `form without its handler (${handlers[page]}): ${tag}`);
      assert.ok(/\smethod="post"/i.test(tag), `form does not post: ${tag}`);
    }
  });
  assert.equal(forms, builtLocales.length * 2, "expected the project and careers forms on each language's pages");
});

test("both form handlers run the spam checks, whose store and log are never served", () => {
  assert.ok(existsSync(new URL("api/guard.php", OUT)), "api/guard.php is missing from the export");
  for (const handler of ["api/project.php", "api/careers.php"]) {
    const code = read(handler);
    assert.ok(code.includes("require __DIR__ . '/guard.php';"), `${handler} does not load the spam checks`);
    assert.ok(/formSeconds\(\)[\s\S]*junkReason\([\s\S]*floodReason\([\s\S]*sendMail\(/.test(code), `${handler}: the spam checks must come before sending`);
  }
  const htaccess = read(".htaccess");
  assert.ok(htaccess.includes("|guard)\\.php$ - [F,L]"), ".htaccess must refuse api/guard.php");
  assert.ok(htaccess.includes("RewriteRule ^api/(mail\\.log|spam\\.log|form-guard\\.json) - [F,L]"), ".htaccess must refuse the spam log and store");
});

test("every choice the project form offers is one its handler names", () => {
  const handler = read("api/project.php");
  for (const path of inBuiltLocales(["/contact-us/", "/ar/contact-us/"])) {
    const [form] = /<form\b[\s\S]*?<\/form>/.exec(pages.get(path).html);
    const options = [...form.matchAll(/<option\b[^>]*>/g)].map(([tag]) => tag);
    const ids = options.map((tag) => /\svalue="([^"]*)"/.exec(tag)?.[1]).filter(Boolean);
    // Topics, job titles, regions, timelines and budgets: the CRM's lists.
    assert.equal(ids.length, 6 + 8 + 34 + 4 + 5, `${path}: the form's lists have changed size`);
    for (const id of ids) assert.ok(handler.includes(`'${id}' =>`), `${path}: project.php does not name "${id}"`);
  }
});

test("every choice the careers form offers is one its handler names, and it uploads files", () => {
  const handler = read("api/careers.php");
  for (const path of inBuiltLocales(["/careers/", "/ar/careers/"])) {
    const [form] = /<form\b[\s\S]*?<\/form>/.exec(pages.get(path).html);
    assert.ok(/\senctype="multipart\/form-data"/i.test(form), `${path}: the form cannot upload files`);
    const inputs = [...form.matchAll(/<input\b[^>]*>/g)].map(([tag]) => tag);
    const picks = inputs.filter((tag) => /\stype="(radio|checkbox)"/.test(tag));
    const options = [...form.matchAll(/<select\b[^>]*name="(?!graduation_year)[^"]*"[^>]*>([\s\S]*?)<\/select>/g)]
      .flatMap(([, body]) => [...body.matchAll(/<option\b[^>]*>/g)].map(([tag]) => tag));
    const ids = [...picks, ...options].map((tag) => /\svalue="([^"]*)"/.exec(tag)?.[1]).filter(Boolean);
    // Education, interest, arrangements, then regions, experience and employment.
    assert.equal(ids.length, 2 + 2 + 3 + 34 + 5 + 3, `${path}: the form's lists have changed size`);
    for (const id of ids) assert.ok(handler.includes(`'${id}' =>`), `${path}: careers.php does not name "${id}"`);
    for (const name of ["cv", "portfolio"]) {
      assert.ok(inputs.some((tag) => /\stype="file"/.test(tag) && tag.includes(` name="${name}"`)), `${path}: no ${name} upload`);
    }
  }
});

test("links that open a new tab are protected with rel=noopener", () => {
  eachPage((html) => {
    for (const [tag] of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) {
      assert.ok(/rel="[^"]*noopener[^"]*"/.test(tag), `missing rel=noopener: ${tag}`);
    }
  });
});

test("every image has alt text and every frame a title", () => {
  eachPage((html) => {
    for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
      // Empty alt only for decorative duplicates that are also hidden from assistive technology.
      const decorative = /\salt=""/.test(tag) && /\saria-hidden="true"/.test(tag);
      assert.ok(decorative || /\salt="[^"]+"/.test(tag), `missing alt: ${tag.slice(0, 120)}`);
    }
    for (const [tag] of html.matchAll(/<iframe\b[^>]*>/g)) {
      assert.ok(/\stitle="[^"]+"/.test(tag), `missing title: ${tag.slice(0, 120)}`);
    }
  });
});

test("review-only content never reaches a default build", () => {
  eachPage((html) => {
    assert.ok(!/Proposed copy|نص مقترح/i.test(html), "review tags leaked into the build");
    assert.ok(!/Concept project/i.test(html), "concept work leaked into the build");
  });
});

test("structured data is valid JSON with verified facts only", () => {
  for (const path of inBuiltLocales(["/", "/ar/"])) {
    const match = pages.get(path).html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(match, `${path}: Organization JSON-LD is missing`);
    const data = JSON.parse(match[1]);
    assert.equal(data["@type"], "Organization");
    assert.equal(data.name, "ORVANN");
    assert.equal(data.email, "info@orvann.com");
    assert.equal(data.telephone, "+201097772331");
    assert.equal(data.address.addressLocality, "Giza");
    assert.equal(data.address.addressCountry, "EG");
    assert.deepEqual(data.sameAs, [
      "https://www.linkedin.com/company/orvann/",
      "https://www.instagram.com/orvann.integrated.solutions/",
      "https://www.facebook.com/share/1J4qtEAmuL/",
    ]);
    for (const key of ["aggregateRating", "review", "award", "numberOfEmployees", "foundingDate"]) {
      assert.ok(!(key in data), `${key} is not a verified fact`);
    }
  }
});

test("indexing settings agree across robots.txt, every page's robots meta and the sitemap", () => {
  const robots = read("robots.txt");
  const blocked = /Disallow: \/\s*$/m.test(robots);
  // Only a build made with ORVANN_ALLOW_INDEXING=false (staging, previews) may block search engines.
  assert.equal(blocked, process.env.ORVANN_ALLOW_INDEXING === "false", "robots.txt does not follow ORVANN_ALLOW_INDEXING");
  eachPage((html) => {
    if (!blocked) assert.ok(/<meta name="robots" content="index, follow"/.test(html), "the page is not open to indexing");
  });
  eachPage((html) => {
    const noindex = /<meta name="robots" content="noindex/.test(html);
    assert.equal(noindex, blocked, "robots.txt and the page's robots meta disagree");
  });
  if (!blocked) assert.ok(/Sitemap: https?:\/\/\S+\/sitemap\.xml/.test(robots), "robots.txt should list the sitemap");

  const sitemap = read("sitemap.xml");
  const listed = [...sitemap.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => m[1]);
  assert.deepEqual([...listed].sort(), [...pages.keys()].sort(), "the sitemap should list every page, and only pages");
});

test("the homepage no longer shows the numbers strip", () => {
  for (const path of inBuiltLocales(["/", "/ar/"])) {
    assert.ok(!/data-to="\d+"/.test(pages.get(path).html), `${path}: the numbers strip should be gone`);
  }
});

test("the homepage follows ORVANN's reference site: nine solutions, no logo strip, no numbers", () => {
  for (const path of inBuiltLocales(["/", "/ar/"])) {
    const html = pages.get(path).html;
    const services = html.match(/<section class="section services" id="services">[\s\S]*?<\/section>/)?.[0] ?? "";
    assert.equal([...services.matchAll(/<article class="service-card">/g)].length, 9, `${path}: expected nine solutions`);
    assert.ok(!/aria-labelledby="clients-title"/.test(html), `${path}: the client logo strip should be gone`);
  }
});

test("every page sits in the site's frame and marks its place; standalone pages have no frame", () => {
  const section = (path) => {
    const first = path.replace(/^\/ar/, "").split("/")[1] || "";
    // While the Our Work page is hidden, its case studies belong to Integrated Solutions.
    return first === "our-projects" && !workPage ? "services" : first;
  };
  eachPage((html, path) => {
    if (standalone(path)) {
      assert.ok(!/<header\b[^>]*site-header|class="site-footer"/.test(html), "site chrome on a standalone page");
      return;
    }
    assert.ok(/<header class="site-header">/.test(html) && /<footer class="site-footer">/.test(html), "header or footer missing");
    // The header's current tab is the page's section (Home, About, Solutions, Our Work, Contact).
    const current = [...html.matchAll(/<a\b[^>]*aria-current="page"[^>]*>/g)].map(([tag]) => tag.match(/href="([^"]+)"/)[1]);
    if (section(path) === "privacy-policy") assert.equal(current.length, 0, "no tab is current on the privacy policy");
    else {
      assert.equal(current.length, 1, "expected one current tab");
      const tab = current[0].replace(/^\/ar/, "").split("/")[1] || "";
      assert.equal(tab, section(path), "the current tab is another section");
    }
    // Every page opens with a banner that names it (its one h1).
    // (Our Work's banner is its title block; Contact opens on its light page, title beside the form.)
    assert.ok(
      /<main\b[^>]*>\s*(<div style="display:contents">\s*)?<(section|header) class="[^"]*(hero|works-intro|contact-page)[^"]*"/.test(html),
      "the page does not open with its banner",
    );
  });
});

test("every page has its own title and description", () => {
  const seen = { title: new Map(), description: new Map() };
  eachPage((html, path) => {
    const values = {
      title: html.match(/<title>([^<]+)<\/title>/)?.[1],
      description: html.match(/<meta name="description" content="([^"]+)"/)?.[1],
    };
    for (const [kind, value] of Object.entries(values)) {
      assert.ok(value, `${kind} missing`);
      assert.ok(!seen[kind].has(value), `same ${kind} as ${seen[kind].get(value)}`);
      seen[kind].set(value, path);
    }
  });
});

test("every solution page leads to the form with its topic chosen, and to the work behind its stories", () => {
  const [form] = /<form\b[\s\S]*?<\/form>/.exec(pages.get("/contact-us/").html);
  const [, topics] = /<select[^>]*name="need"[^>]*>([\s\S]*?)<\/select>/.exec(form);
  for (const [id, [servicePath, topic]] of Object.entries(servicePages)) {
    assert.ok(topics.includes(`value="${topic}"`), `the form has no "${topic}" topic`);
    for (const path of inBuiltLocales([servicePath, `/ar${servicePath}`])) {
      const { html } = pages.get(path);
      const contact = localeOf(path) === "ar" ? "/ar/contact-us/" : "/contact-us/";
      assert.ok(html.includes(`href="${contact}?need=${topic}#project-form"`), `${path}: no link to the form for ${id}`);
      if (work && withCaseStudies.includes(id)) {
        assert.ok(/href="(\/ar)?\/our-projects\/[^"#]+\/(#[^"]+)?"/.test(html), `${path}: no related case study`);
      }
    }
  }
});

test("every page has its own canonical URL and complete sharing metadata", () => {
  eachPage((html, path) => {
    const canonical = html.match(/<link rel="canonical" href="https?:\/\/[^/"]+([^"]*)"/);
    assert.ok(canonical, "canonical link missing");
    // Next writes the root canonical as the bare origin, which is equivalent to "/".
    assert.equal(canonical[1] || "/", path, "canonical points at another page");
    for (const property of ["og:title", "og:description", "og:site_name", "og:url", "og:locale", "og:image", "og:image:alt"]) {
      assert.ok(new RegExp(`<meta property="${property}" content="[^"]+"`).test(html), `${property} missing`);
    }
    assert.ok(/<meta property="og:image" content="[^"]+opengraph-image/.test(html), "og:image is not the share image");
    assert.ok(/<meta name="twitter:card" content="summary_large_image"/.test(html), "twitter card missing");
    assert.ok(/<meta name="twitter:image" content="[^"]+"/.test(html), "twitter:image missing");
  });
});

test("the export carries the host's rewrite rules and a 404 page per language", () => {
  const htaccess = read(".htaccess");
  assert.ok(/^RewriteEngine On$/m.test(htaccess), ".htaccess (English at the root) is missing");
  // www.orvann.com reaches its page on https://orvann.com in one redirect: the first rule.
  const rules = htaccess.split(/\r?\n/).filter((line) => /^Rewrite(Cond|Rule)\s/.test(line));
  assert.equal(rules[0], "RewriteCond %{HTTP_HOST} ^www\\.orvann\\.com$ [NC]", "the www redirect must come first");
  assert.equal(rules[1], "RewriteRule ^ https://orvann.com%{REQUEST_URI} [R=301,L]");
  assert.ok(read("ar/.htaccess").includes("ErrorDocument 404 /ar/404/index.html"), "Arabic 404 rule is missing");
  for (const locale of builtLocales) {
    const html = read(`${locale}/404/index.html`);
    assert.ok(html.includes(`lang="${locale}"`), `${locale} 404 page is in the wrong language`);
    assert.ok(/<meta name="robots" content="noindex/.test(html), `${locale} 404 page must not be indexed`);
  }
});

// A byte-order mark at the top of a stylesheet ends up inside the bundled CSS, where it is
// part of the next selector and silently drops that rule (it once took the hero flight's
// `position: absolute` and let it grow the page to tens of thousands of pixels on phones).
test("no stylesheet carries a byte-order mark", () => {
  const css = readdirSync(OUT, { recursive: true }).filter((name) => String(name).endsWith(".css"));
  assert.ok(css.length > 0, "no CSS in the export");
  for (const name of css) {
    assert.ok(!readFileSync(new URL(String(name), OUT)).includes(Buffer.from([0xef, 0xbb, 0xbf])), `${name} has a byte-order mark`);
  }
});
