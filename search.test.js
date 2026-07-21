#!/usr/bin/env node
/*
 * A dashboard keresőmotorjának tesztje.  Futtatás:  node search.test.js
 *
 * A motort és az adatokat KÖZVETLENÜL az index.html-ből olvassa ki, tehát nem tud
 * elavulni: ha a keresőt átírod, ez a teszt a friss kódot ellenőrzi.
 */
const fs = require("fs");
const path = require("path");

const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const grab = (re, name) => {
  const m = html.match(re);
  if (!m) { console.error(`❌ nem találom az index.html-ben: ${name}`); process.exit(2); }
  return m[0];
};

// a keresőmotor + a hozzá kellő adatszerkezetek kiemelése
const src = [
  grab(/const CATLABEL=\{[\s\S]*?\};/, "CATLABEL"),
  grab(/const COSTLABEL=\{[^}]*\};/, "COSTLABEL"),
  grab(/const D=\[[\s\S]*?\n\];/, "D (adattömb)"),
  grab(/const fold = s =>[\s\S]*?const qTokens = raw =>[^\n]*/, "keresőmotor"),
].join("\n");

const ctx = {};
new Function("ctx", src + "\nObject.assign(ctx,{D,score,qTokens,fold,withinEd,maxDist});")(ctx);
const { D, score, qTokens } = ctx;

// a render() két menetének pontos mása: 1) szigorú, 2) csak ha üres → elgépelés-tűrő
function search(qs) {
  const toks = qTokens(qs);
  if (!toks.length) return { n: D.length, approx: false, top: [], topCat: [] };
  const run = fuzzy => D.filter(x => { const r = score(x, toks, fuzzy); if (!r) return false; x._s = r.s; return true; });
  let items = run(false), approx = false;
  if (!items.length) { items = run(true); approx = items.length > 0; }
  items.sort((a, b) => (b._s - a._s) || (b.cv - a.cv));
  return { n: items.length, approx, top: items.slice(0, 3).map(x => x.n), topCat: items.slice(0, 3).map(x => x.c) };
}

let fail = 0, pass = 0;
const check = (ok, label, extra = "") => {
  if (ok) { pass++; console.log(`✅ ${label}${extra}`); }
  else { fail++; console.log(`❌ ${label}${extra}`); }
};

console.log(`\n── ${D.length} tétel, keresőmotor-tesztek ──\n`);

// 1) ékezet-függetlenség: a két alaknak azonos eredményt kell adnia
for (const [a, b] of [["konyveles", "könyvelés"], ["halozat", "hálózat"], ["kiberbiztonsag", "kiberbiztonság"]]) {
  const ra = search(a), rb = search(b);
  check(ra.n === rb.n && ra.n > 0, `ékezet-független: "${a}" ≡ "${b}"`, `  (${ra.n} = ${rb.n})`);
}

// 2) magyar ↔ angol átjárás: mindkét nyelven találjon, és a topon a helyes kategória legyen
for (const [hu, en, cat] of [
  ["konyveles", "accounting", "ACC"],
  ["halozat", "network", "NET"],
  ["adomanygyujtes", "fundraising", "NPO"],
  ["ellatasi lanc", "supply chain", "SCM"],
  ["kiberbiztonsag", "cybersecurity", "SEC"],
]) {
  const rh = search(hu), re = search(en);
  check(rh.n > 0 && re.n > 0, `HU↔EN átjárás: "${hu}" / "${en}"`, `  (${rh.n} / ${re.n})`);
  check(rh.topCat[0] === cat, `  relevancia: "${hu}" első találata ${cat} kategóriás`, `  (${rh.topCat[0]} — ${rh.top[0]})`);
}

// 3) elgépelés-tűrés HATÁROKKAL — és csak akkor, ha pontos találat nincs
for (const [typo, want] of [["docekr", "Docker"], ["kubernets", "Kubernetes"], ["linx", "Linux"], ["pyhton", "Python"]]) {
  const r = search(typo);
  check(r.n > 0 && r.approx && new RegExp(want, "i").test(r.top[0]),
    `elgépelés: "${typo}" → ${want}`, `  (${r.n} közelítő, első: ${r.top[0]})`);
}
for (const exact of ["docker", "linux", "python", "kubernetes"]) {
  check(!search(exact).approx, `a hibatűrés nem szennyezi a pontos keresést: "${exact}"`);
}
// a hibahatár tartson: rövid és értelmetlen szó ne hozzon vissza mindent
for (const junk of ["qwxzptrv", "zzz", "abc"]) {
  check(search(junk).n === 0, `hibahatár: "${junk}" → 0 találat`);
}

// 4) rövid kifejezés nem illeszkedhet szó belsejébe ("ai" ≠ "train")
const ai = search("ai");
check(ai.n > 0 && ai.n < D.length / 2, `rövid szó szóhatáros: "ai" nem hozza a fél listát`, `  (${ai.n}/${D.length})`);

// 5) több szó = ÉS kapcsolat
const both = search("docker kubernetes"), one = search("docker");
check(both.n > 0 && both.n <= one.n, `több token ÉS-kapcsolat`, `  (docker=${one.n} → docker+kubernetes=${both.n})`);

// 6) teljesítmény
const t0 = Date.now();
for (let i = 0; i < 100; i++) { search("kubernets halozat"); search("konyveles"); }
const per = (Date.now() - t0) / 200;
check(per < 30, `teljesítmény`, `  (${per.toFixed(2)} ms/keresés)`);

console.log(`\n${fail ? `❌ ${fail} bukott` : "✅ minden zöld"} — ${pass}/${pass + fail}\n`);
process.exit(fail ? 1 : 0);
