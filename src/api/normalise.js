// تحويل رد الـ API لشكل واحد بيعرفه الموقع كله. الدوال هنا نقيّة،
// فالسكريبت اللي بيعمل النسخة المحفوظة بيستخدمها زي المتصفح بالظبط.
import { BASE, SECTIONS } from "./queries.js";

export function stepsFrom(text) {
  return String(text || "")
    .replace(/(^|\n)\s*step\s*\d+\s*[:.\-]?\s*/gi, "\n")
    .split(/\r\n|\r|\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 2);
}

export function ingredientsFrom(raw) {
  const out = [];
  for (let i = 1; i <= 20; i += 1) {
    const item = (raw[`strIngredient${i}`] || "").trim();
    const measure = (raw[`strMeasure${i}`] || "").trim();
    if (item) out.push({ item, measure });
  }
  return out;
}

// الـ API مبيديش وقت تحضير، فبنحسبه من عدد خطوات الوصفة ونقرّبه لخمس
// دقايق. رقم مش ثابت مكتوب بإيد، وبيتحرك مع الطبق لو الوصفة اتغيرت.
export function minutesFrom(steps) {
  const raw = 10 + steps.length * 3;
  return Math.round(raw / 5) * 5;
}

export function normalise(raw, section) {
  const steps = stepsFrom(raw.strInstructions);
  return {
    id: String(raw.idMeal),
    section,
    name: raw.strMeal,
    area: raw.strArea || "",
    category: raw.strCategory || "",
    image: raw.strMealThumb || "",
    local: `img/dish/${raw.idMeal}.jpg`,
    ingredients: ingredientsFrom(raw),
    steps,
    minutes: minutesFrom(steps),
    serves: 2,
  };
}

async function search(term, signal) {
  const res = await fetch(`${BASE}/search.php?s=${encodeURIComponent(term)}`, { signal, cache: "no-store" });
  if (!res.ok) throw new Error(`TheMealDB ${res.status}`);
  const data = await res.json();
  return data.meals || [];
}

// بيجيب المنيو كله من الـ API: طلب لكل استعلام، ثم ترتيب وتقسيم على الأقسام.
export async function fetchMenu({ signal } = {}) {
  const lists = await Promise.all(
    SECTIONS.flatMap((section) => section.queries.map(([term]) => search(term, signal)))
  );
  return assemble(lists.flat());
}

// نفس التجميع بالظبط، بس من ردود محفوظة. بيستخدمه سكريبت النسخة المحفوظة.
export function assemble(rawMeals) {
  const seen = new Set();
  const menu = [];
  const pool = rawMeals.filter((m) => m && m.idMeal && m.strMeal);
  for (const section of SECTIONS) {
    const picked = [];
    for (const [term, take] of section.queries) {
      let used = 0;
      for (const raw of pool) {
        if (picked.length >= section.limit || used >= take) break;
        const id = String(raw.idMeal);
        if (seen.has(id)) continue;
        if (!matches(raw, term)) continue;
        seen.add(id);
        used += 1;
        picked.push(normalise(raw, section.key));
      }
    }
    menu.push(...picked);
  }
  return menu;
}

// البحث بيرجّع أي طبق فيه الكلمة، فبنفلتر على الاسم نفسه بكلمة كاملة
// (والجمع)، عشان "wrap" ميجيبش "wrapped" و"fries" ميجيبش "fried".
function matches(raw, term) {
  const name = String(raw.strMeal || "");
  const safe = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`\\b${safe}s?\\b`, "i").test(name);
}
