// Checks the collection in public/wisdoms.js: unique ids, known sources and tags,
// both languages filled in, and every related pair pointing at real wisdoms.
import { readFileSync } from "node:fs";
import vm from "node:vm";

const ctx = {};
vm.createContext(ctx);
vm.runInContext(readFileSync(new URL("../public/wisdoms.js", import.meta.url), "utf8") +
  "\n;globalThis.out = { SOURCES, WISDOMS, RELATED_PAIRS, TAGS };", ctx);
const { SOURCES, WISDOMS, RELATED_PAIRS, TAGS } = ctx.out;

const errors = [];
for (const [key, src] of Object.entries(SOURCES))
  if (!/^\d{4}-\d{2}-\d{2}$/.test(src.added || "")) errors.push(`source ${key}: missing added date (YYYY-MM-DD)`);
const ids = new Set();
for (const w of WISDOMS) {
  if (ids.has(w.id)) errors.push(`duplicate id ${w.id}`);
  ids.add(w.id);
  if (!SOURCES[w.source]) errors.push(`${w.id}: unknown source ${w.source}`);
  if (!w.tags?.length) errors.push(`${w.id}: no tags`);
  for (const t of w.tags || []) if (!TAGS[t]) errors.push(`${w.id}: unknown tag ${t}`);
  for (const lang of ["ru", "en"]) for (const f of ["title", "essence", "why", "example", "exampleTeen"])
    if (!w[lang]?.[f]?.trim()) errors.push(`${w.id}: missing ${lang}.${f}`);
}
for (const [a, b] of RELATED_PAIRS) for (const id of [a, b])
  if (!ids.has(id)) errors.push(`related pair points at missing id ${id}`);

if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`OK: ${WISDOMS.length} wisdoms, ${Object.keys(SOURCES).length} articles, ${Object.keys(TAGS).length} topics, ${RELATED_PAIRS.length} links`);
