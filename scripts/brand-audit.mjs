// Mechanical brand-consistency audit. Usage: node scripts/brand-audit.mjs
// Exit 0 = every rule clean. Exit 1 = violations listed with file:line.
// Rules mirror .agents/rules/design.md. Scope: components/, src/, lib/data, lib/jsonld.ts.
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, relative, sep } from "node:path";

const ROOT = process.cwd();
const SCOPE = ["components", "src", "lib/data", "lib/jsonld.ts"];
const EXT = /\.(tsx|ts|astro|css)$/;
const norm = (p) => relative(ROOT, p).split(sep).join("/");

function walk(p, out = []) {
  if (!existsSync(p)) return out;
  if (statSync(p).isDirectory()) {
    for (const f of readdirSync(p)) walk(join(p, f), out);
  } else if (EXT.test(p)) out.push(p);
  return out;
}
const files = SCOPE.flatMap((s) => walk(join(ROOT, s)));
const tokensFile = "src/styles/global.css";

const BLUR_OK = /(Header|CartDrawer|SearchOverlay)\.tsx$/;
const rules = [
  { id: "font-mono", re: /\bfont-mono\b/ },
  { id: "stray-font", re: /Bodoni|Montserrat|Playfair|Geist/ },
  { id: "serif-alias", re: /\b(font-display|font-editorial-serif|font-editorial|font-serif-display|serif-display)\b/, skip: (f) => f === tokensFile },
  { id: "tiny-type", re: /text-\[(?:[0-9]|10)(?:\.\d+)?px\]/ },
  { id: "hex-literal", re: /#[0-9A-Fa-f]{6}\b|#[0-9A-Fa-f]{3}\b(?![0-9A-Za-z-])/, skip: (f, l) => f === tokensFile || /\bhex:/.test(l) || /&#\d+;|href="#|url\(#|id="#/.test(l) },
  { id: "default-palette", re: /\b(?:bg|text|border|from|to|via|ring|fill|stroke)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}\b/ },
  { id: "retired-accent", re: /\b(?:bg|text|border|from|to|via|ring|fill)-(?:peach|sage|citrus)(?:-[a-z]+)?\b/ },
  { id: "off-radius", re: /\brounded(?:-[trbl]{1,2})?-(?:md|lg|xl|2xl|3xl)\b/ },
  { id: "shadow", re: /\bshadow-(?:xs|sm|md|xl|2xl)\b/ },
  { id: "glass", re: /\bbackdrop-blur(?:-[a-z0-9]+)?\b/, skip: (f) => BLUR_OK.test(f) },
  { id: "pulse-ping", re: /\banimate-(?:ping|pulse|bounce)\b/ },
  { id: "ornament", re: /✦|✨|★|☆|\bSparkles\b/ },
  { id: "slop-word", re: /\b(?:effortless(?:ly)?|seamless(?:ly)?|elevat(?:e|es|ed|ing)|timeless|whisper|unleash|redefin\w*|tapestry|delve)\b/i },
  { id: "journey-word", re: /\bjourney\b/i },
  { id: "bespoke", re: /\bbespoke\b/i, skip: (f, l) => /CorporateGifting|corporate-gifting/.test(f) || /\bslug:/.test(l) },
  { id: "gold-claim", re: /\bgold\b(?![- ]tone)|vermeil|\b18k\b|\bPVD\b|molecular|vacuum[- ](?:bonded|deposit)|golden/i, skip: (f, l) => /\bhex:/.test(l) || /id: "/.test(l) || /\bslug:/.test(l) },
  { id: "em-dash", re: /—/ , skip: (f, l) => /^\s*(\/\/|\*|\/\*|\{\/\*)/.test(l) },
  { id: "fake-social-proof", re: /aggregateRating|reviewCount|ratingValue|Verified \d|verified buyer|\.rating\b|top[- ]rated|best[- ]rated|Verified Atelier/i },
];

const hits = Object.fromEntries(rules.map((r) => [r.id, []]));
for (const abs of files) {
  const f = norm(abs);
  const lines = readFileSync(abs, "utf8").split(/\r?\n/);
  lines.forEach((l, i) => {
    for (const r of rules) {
      if (r.re.test(l) && !(r.skip && r.skip(f, l))) hits[r.id].push(`${f}:${i + 1}`);
    }
  });
}

// Orphan colors: a color utility naming a token that is not defined renders nothing, and the build still passes.
const cssSrc = existsSync(join(ROOT, tokensFile)) ? readFileSync(join(ROOT, tokensFile), "utf8") : "";
const defined = new Set([...cssSrc.matchAll(/--color-([a-z0-9-]+)\s*:/g)].map((m) => m[1]));
["white", "black", "transparent", "current", "inherit"].forEach((c) => defined.add(c));
const NOT_COLOR = /^(?:xs|sm|md|lg|xl|[2-9]xl|base|left|right|center|justify|start|end|wrap|nowrap|balance|pretty|ellipsis|clip|top|bottom|t|b|l|r|x|y|tl|tr|bl|br|micro|none|solid|dashed|dotted|double|hidden|auto|cover|contain|fixed|local|scroll|opacity|origin|inset|uppercase|lowercase|capitalize|normal|underline|overline|line-through|offset-.+|gradient.*|shadow|clamp|collapse|spacing)$/;
const colorRe = /(?<![\w-])(?:bg|text|border|from|via|to|ring|fill|stroke|divide|outline|decoration|accent|caret)-([a-z]+(?:-[a-z]+)*)(?:\/\d+)?(?![\w[-])/g;
hits["orphan-color"] = [];
hits["pill"] = [];
for (const abs of files) {
  const f = norm(abs);
  if (!/\.(tsx|astro)$/.test(f)) continue;
  readFileSync(abs, "utf8").split(/\r?\n/).forEach((l, i) => {
    for (const m of l.matchAll(colorRe)) {
      if (!defined.has(m[1]) && !NOT_COLOR.test(m[1])) hits["orphan-color"].push(`${f}:${i + 1} (${m[0]})`);
    }
    if (/\brounded-full\b/.test(l) && /\bp[xy]-\d/.test(l)) hits["pill"].push(`${f}:${i + 1}`);
  });
}
rules.push({ id: "orphan-color" }, { id: "pill" });

// Structural checks.
const structural = [];
if (existsSync(join(ROOT, "lib/data/reviews.ts"))) structural.push("lib/data/reviews.ts still exists (generated reviews)");
const css = existsSync(join(ROOT, tokensFile)) ? readFileSync(join(ROOT, tokensFile), "utf8") : "";
if (/!important/.test(css)) structural.push(`${tokensFile} still has !important color utilities`);
if (!/--text-micro/.test(css)) structural.push(`${tokensFile} is missing the --text-micro token`);

let bad = 0;
console.log("BAZZARO brand audit\n");
for (const r of rules) {
  const n = hits[r.id].length;
  bad += n;
  console.log(`${n === 0 ? "PASS" : "FAIL"}  ${r.id.padEnd(18)} ${n}`);
  hits[r.id].slice(0, 6).forEach((h) => console.log(`        ${h}`));
  if (n > 6) console.log(`        ... +${n - 6} more`);
}
for (const s of structural) { bad++; console.log(`FAIL  structure          ${s}`); }
console.log(bad === 0 ? "\nAll clean." : `\n${bad} violation(s).`);
process.exit(bad === 0 ? 0 : 1);
