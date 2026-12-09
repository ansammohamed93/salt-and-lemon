// طبقة الـ API لوحدها: مفيش أي مكوّن بيعرف شكل الـ fetch أو شكل الرد.
// TheMealDB مجاني ومحتاجش مفتاح، ومسموح من أي أوريجين (access-control-allow-origin: *).
const BASE = "https://www.themealdb.com/api/json/v1/1";
const TIMEOUT_MS = 6000;

// نفس فلتر السناك شوت: سيفود × بلاد المتوسط. أي طبق بره الفلتر مش بيتعرض.
export const MED_AREA = new Set([
  "Greek", "Italian", "Spanish", "Turkish", "Lebanese", "Moroccan", "Tunisian",
  "Syrian", "Croatian", "Portuguese", "French", "France", "Egyptian",
  "Algerian", "Libyan", "Cypriot", "Maltese",
]);

export const MIN_DISHES = 18;

function stepsFrom(text) {
  return String(text || "")
    .split(/\r\n|\r|\n/)
    .map((line) => line.trim())
    .filter((line) => !/^(step|STEP)\s*\d+\s*[:.]?$/.test(line))
    .map((line) => line.replace(/^(step|STEP)\s*\d+\s*[:.]\s*/, ""))
    .filter((line) => line.length > 2);
}

export function normaliseMeal(raw) {
  const ingredients = [];
  for (let i = 1; i <= 20; i += 1) {
    const item = (raw[`strIngredient${i}`] || "").trim();
    const measure = (raw[`strMeasure${i}`] || "").trim();
    if (item) ingredients.push({ item, measure });
  }
  return {
    id: String(raw.idMeal),
    name: raw.strMeal,
    area: raw.strArea || raw.strCountry || "",
    country: raw.strCountry || "",
    category: raw.strCategory || "",
    image: raw.strMealThumb || "",
    imageRemote: raw.strMealThumb || "",
    ingredients,
    steps: stepsFrom(raw.strInstructions),
  };
}

export function keepDish(meal) {
  if (!meal || !meal.id) return false;
  if (meal.category && meal.category !== "Seafood") return false;
  return MED_AREA.has(meal.area);
}

async function getJSON(path, signal) {
  const res = await fetch(`${BASE}/${path}`, { signal, cache: "no-store" });
  if (!res.ok) throw new Error(`TheMealDB ${res.status}`);
  return res.json();
}

// بيرجّع الأطباق كاملة: الفلتر بيرجّع اسم وصورة بس، فبنجيب كل طبق لوحده.
export async function fetchDishes({ signal, timeout = TIMEOUT_MS } = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeout);
  const stop = () => clearTimeout(timer);
  if (signal) signal.addEventListener("abort", () => ctrl.abort(), { once: true });

  try {
    const list = await getJSON("filter.php?c=Seafood", ctrl.signal);
    const rows = (list.meals || []).filter((m) => MED_AREA.has(m.strArea || ""));
    if (!rows.length) throw new Error("empty seafood list");

    const full = await Promise.all(
      rows.map(async (row) => {
        try {
          const one = await getJSON(`lookup.php?i=${row.idMeal}`, ctrl.signal);
          return normaliseMeal((one.meals || [])[0] || row);
        } catch (err) {
          return null;
        }
      })
    );
    const meals = full.filter((m) => keepDish(m) && m.steps.length);
    if (meals.length < MIN_DISHES) throw new Error(`only ${meals.length} dishes`);
    return meals;
  } finally {
    stop();
  }
}
