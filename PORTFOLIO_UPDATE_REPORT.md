# Portfolio update · 29 December 2026

## Personal portfolio refinement

The homepage previously gave Kencana the only large project entry. The hero, About and contact now use the supplied English copy and Indonesian equivalents. Four equal cards use original line illustrations. The Kencana case study keeps the technical details, Urban Services links to the public site, INKA opens an internal project summary and QR Ruang Arsip links to GitHub. The nine other projects retain their original destinations. Seven category filters cover all thirteen entries. Each career entry includes employer, title, location, period, engagement, overview, contributions and stack. AI and IoT join the other five skills groups.

### Evidence and limits

- Removed the 20% interaction, 35% load speed, 70% automation, 30% bug reduction and 50+ employee claims from the site and downloadable one-page PDF. The older PDF repeats these claims without baseline measurements or supporting records.
- The original PDF lists BNSP Junior Web Developer in 2024. No certificate or named LSP is available to verify the issuer independently. The entry is separate from the 2025 Luarsekolah training.
- Kencana job title and completion dates follow the supplied correction. The project role is separate. UHS and MPM are from the latest brief. The period on the Qatar card reflects the CEBES internship, not independently verified project dates. QR Ruang Arsip uses the 2026 public repository year and a functional contribution label, without a sole ownership claim.
- The INKA stack is limited to the supplied GPT-2 use case. No private URL or simulated dashboard is shown. Kencana illustrations on the homepage are separate from the case study gallery.

### Refinement checks

ESLint 9 with selected JavaScript rules, TypeScript 5 checkJs on browser scripts, node build.cjs and git diff --check passed. Tools were installed outside the project. Edge tests covered seven filters, all thirteen entries, four featured illustrations, four career stacks, Indonesian copy, the INKA disclosure and case study navigation on all six widths. The new PDF is one page. The external recheck returned HTTP 200 on all public project destinations and the GitHub profile. LinkedIn returned 999. No messages were sent.

## Audit and decisions

The original site was a single static HTML page with inline CSS, JavaScript and English/Indonesian dictionaries. Separate legacy CSS and JS files were disconnected. The portrait, dark cream/gold palette, Plus Jakarta Sans, project list, contact links, translation controls and experience markup were reusable. The cursor animation ran continuously. No active theme switch, dedicated About page, Netlify config, sitemap, test scripts, package manifest or type checker were present. The Kencana modal mixed languages and the timeline showed an ongoing Full Stack Developer position. The older project entry and modal cited conflicting module counts. No Kencana screenshots or company source were supplied.

## Content and implementation

- Full-Stack Software Engineer with the requested supporting line, project, PDF download and contact actions. About includes Information Technology at Universitas Brawijaya and BNSP Junior Web Developer.
- IT Support Intern at PT Kencana Maju Bersama, Surabaya, September–December 2026, completed. Full-Stack Development & System Architecture describes the work. Sole Full-Stack Engineer & System Architect is a project role. CEBES, Luarsekolah and INKA remain on the timeline.
- The four featured projects share one grid. Six skill groups complement the restored scrolling strip.
- /projects/kencana/ covers overview, objectives, lifecycle, component map, ten expandable business modules, project scope, five engineering challenges, evidence, confidentiality and reflection. The diagram groups responsibilities without specifying network or database links.
- Restored the original split portrait hero, cream and gold palette, Plus Jakarta Sans and JetBrains Mono, skill grid, experience rows and project list. The new case study uses the same typography and rules. Kept the native pointer and bilingual controls. Added mobile menu, focus styles, responsive grids, reduced-motion support, sticky desktop contents and a native dialog with zoom and keyboard navigation. No client framework or production package install.
- Static page metadata, canonical and Open Graph URLs, generated sitemap and robots file. The shared portrait is the temporary social image. The default origin comes from the previous resume. SITE_URL overrides Netlify URL and the default. Publish only built output.
- The build copies explicit site files and approved gallery images. Backup files, reports, tests and unused assets stay out of the build. The JSON manifest is public. Never store confidential details there.

## Files

Modified index.html, css/style.css and js/script.js. Added projects/kencana/index.html, js/gallery.js, kencana.json, assets/images/projects/kencana/*/.gitkeep, build.cjs, netlify.toml, .gitignore, qa.cjs, PORTFOLIO_UPDATE_REPORT.md, PORTFOLIO_ASSET_CHECKLIST.md and assets/files/Devita-Melya-Sari-Resume.pdf. Generated dist/ is ignored.

The existing PDF listed Full Stack Developer and Sep 2026–Present. It remains unchanged in source and is excluded from dist. Both download links use a separate concise English resume with corrected title and dates. It omits the phone number, grades and some implementation detail. Review the new version before release. Added ongoing D4 at PENS, SMK Telkom Malang and Microsoft Office certification from that PDF.

## Before publication

Use PORTFOLIO_ASSET_CHECKLIST.md for the 30 proposed WebP files across the public site, admin, CRM, careers, marketing, operations, architecture, evidence and documentation. Screenshots and excerpts require approval and irreversible redaction. No private company repository was accessed. Confirm 54 product pages, 196 documented endpoints, 2,356 imported records, two languages, 10+ modules and ownership against approved evidence. Review resume accuracy and contact details. Confirm service relationships before adding technical arrows. Unverified figures remain in pendingMetrics in the local source. The build excludes that field. Update the public metrics list only after confirmation.

## Verification

- Local production build with Node 24 and JS syntax checks. No existing test runner, linter or type configuration. No TypeScript sources. Inspected the build inventory and scanned the output text for common credential markers. No company assets were included. This is a limited review, not a security certification.
- Edge via Playwright at 375, 390, 768, 1280, 1440 and 1920 px. Checked page widths, nav sections, mobile menu, language persistence, project and timeline counts, case route, refresh, back/forward, accordions and PDF download. Local test server models directory redirects. Browser-only fixture used the portrait for gallery controls and invalid bytes for a missing image. Arrow keys, zoom, Escape and fallback passed. Real corporate images remain untested.
- Reviewed mobile and desktop homepage captures and desktop case hero. axe-core returned no violations in sampled states (home 375 and 1280, case 1280). No screen reader, cross-browser, real device, live Netlify or field Core Web Vitals measurements. Original portrait is about 762 KB. The website uses Google Fonts with fallback.
- HTTP GET returned 200 on 13 of 14 distinct outbound project/profile URLs including Kencana. LinkedIn returned 999, verify manually. HTTP status does not establish Drive permissions. Mail links inspected without sending email.
- Reproduce with Node, Edge and Playwright plus axe-core installed in an external QA directory. Set NODE_PATH to that directory's node_modules, run node build.cjs then node qa.cjs. No test dependencies are shipped.

## Deployment after approval

1. Review the PDF, screenshots, numbers, confidentiality and origin. For a custom domain set SITE_URL to its full HTTPS origin. Default was taken from the old CV, https://portofolio-devitamlyaa.netlify.app.
2. From a clean checkout run node build.cjs. Inspect dist for approved assets only. Use a fresh output directory when revoking previous approvals.
3. Netlify uses netlify.toml with build command node build.cjs and publish directory dist. Publish only dist after explicit approval. A physical projects/kencana/index.html handles the nested path without a SPA catch-all.
4. Check both pages, deep-link refresh, downloads, sitemap.xml, robots.txt, canonical and social preview on the approved deployment. No production push or deployment was performed.
