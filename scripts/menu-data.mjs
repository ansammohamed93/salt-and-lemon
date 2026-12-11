// بيبني النسخة المحفوظة من المنيو وينزّل صور الأطباق وصور الهيرو.
// شغّله بعد أي تعديل في الاستعلامات: node scripts/menu-data.mjs
import fs from "node:fs/promises";
import path from "node:path";
import { SECTIONS, HERO_DISHES } from "../src/api/queries.js";
import { assemble } from "../src/api/normalise.js";

const OUT_JSON = "src/api/snapshot.json";
const DISH_DIR = "public/img/dish";
const HERO_DIR = "public/img/hero";

async function search(term) {
  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(term)}`);
  if (!res.ok) throw new Error(`search ${term}: ${res.status}`);
  const data = await res.json();
  return data.meals || [];
}

async function download(url, file) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  await fs.writeFile(file, Buffer.from(await res.arrayBuffer()));
}

const terms = SECTIONS.flatMap((s) => s.queries.map(([term]) => term));
const raw = (await Promise.all(terms.map(search))).flat();
const menu = assemble(raw);

if (menu.length < 12) throw new Error(`only ${menu.length} dishes, check the queries`);

await fs.mkdir(DISH_DIR, { recursive: true });
await fs.mkdir(HERO_DIR, { recursive: true });

for (const dish of menu) {
  await download(dish.image, path.join(DISH_DIR, `${dish.id}.jpg`));
}
for (const id of HERO_DISHES) {
  const dish = menu.find((d) => d.id === id);
  if (!dish) throw new Error(`hero dish ${id} is not in the menu`);
  await download(dish.image, path.join(HERO_DIR, `${id}.jpg`));
}

await fs.writeFile(OUT_JSON, JSON.stringify({ builtAt: new Date().toISOString().slice(0, 10), menu }, null, 1) + "\n");

const counts = SECTIONS.map((s) => `${s.key}:${menu.filter((d) => d.section === s.key).length}`);
console.log(`menu ${menu.length} dishes (${counts.join(" ")})`);
for (const dish of menu) console.log(` ${dish.section.padEnd(10)} ${dish.id} ${dish.name} [${dish.ingredients.length} ing, ${dish.steps.length} steps]`);
