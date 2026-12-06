// Checks the collection in public/wisdoms.js: unique ids, known sources and tags,
// both languages filled in, and every related pair pointing at real wisdoms.
import { readFileSync, existsSync } from "node:fs";
import vm from "node:vm";

const ctx = {};
vm.createContext(ctx);
vm.runInContext(readFileSync(new URL("../public/wisdoms.js", import.meta.url), "utf8") +
  "\n;globalThis.out = { SOURCES, WISDOMS, RELATED_PAIRS, TAGS, BOOKS };", ctx);
vm.runInContext(readFileSync(new URL("../public/questions.js", import.meta.url), "utf8") + "\n;globalThis.out.QUESTIONS = QUESTIONS;", ctx);
const { SOURCES, WISDOMS, RELATED_PAIRS, TAGS, QUESTIONS, BOOKS } = ctx.out;
const Q_TYPES = ["recall", "check", "argue", "together"];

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
// Источники статьи: refs — книги, авторы, идеи, исследования; у каждой ссылки есть ru и en
for (const [key, src] of Object.entries(SOURCES)) for (const r of src.refs || []) {
  if (!["book", "person", "idea", "study"].includes(r.kind)) errors.push(`${key}: unknown ref kind ${r.kind}`);
  if (!r.ru?.trim() || !r.en?.trim()) errors.push(`${key}: ref needs ru and en`);
  if (r.kind === "book" && !BOOKS[r.book]) errors.push(`${key}: book ref "${r.en}" needs a book key from BOOKS`);
}

// Вопросы: у каждой мудрости 2–4, известного типа, без повторов типа, RU и EN; teen-версия — обе или ни одной
let nQ = 0;
for (const w of WISDOMS) {
  const qs = QUESTIONS[w.id];
  if (!qs || qs.length < 2 || qs.length > 4) { errors.push(`${w.id}: needs 2–4 questions`); continue; }
  const seen = new Set();
  for (const q of qs) {
    nQ++;
    if (!Q_TYPES.includes(q.t)) errors.push(`${w.id}: unknown question type ${q.t}`);
    if (seen.has(q.t)) errors.push(`${w.id}: two questions of type ${q.t}`);
    seen.add(q.t);
    if (!q.ru?.trim() || !q.en?.trim()) errors.push(`${w.id}: question missing ru/en`);
    if (!!q.ruTeen !== !!q.enTeen) errors.push(`${w.id}: teen question needs both ru and en`);
  }
}
for (const id of Object.keys(QUESTIONS)) if (!ids.has(id)) errors.push(`questions for missing wisdom ${id}`);

// Картинки-превью для ссылок /w/<id>: есть для каждой мудрости и сделаны по текущему тексту (python3 tools/make_og.py)
const og = JSON.parse(readFileSync(new URL("../public/og/meta.json", import.meta.url), "utf8"));
for (const w of WISDOMS) for (const lang of ["ru", "en"]) {
  const m = og[w.id]?.[lang];
  if (!m || m.title !== w[lang].title || m.essence !== w[lang].essence ||
      !existsSync(new URL(`../public/og/${w.id}-${lang}.jpg`, import.meta.url)))
    errors.push(`${w.id}: link preview (${lang}) missing or outdated — run python3 tools/make_og.py`);
  else if (JSON.stringify(og[w.id].q?.[lang]) !== JSON.stringify((QUESTIONS[w.id] || []).map(q => q[lang])))
    errors.push(`${w.id}: questions in public/og/meta.json outdated — run python3 tools/make_og.py`);
}

for (const [a, b] of RELATED_PAIRS) for (const id of [a, b])
  if (!ids.has(id)) errors.push(`related pair points at missing id ${id}`);

if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`OK: ${WISDOMS.length} wisdoms, ${Object.keys(SOURCES).length} articles, ${Object.keys(TAGS).length} topics, ${RELATED_PAIRS.length} links, ${nQ} questions`);
