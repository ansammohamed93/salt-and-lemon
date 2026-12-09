// الواجهة اللي الصفحات بتكلّمها: بتحاول تجيب لايف، ولو فشلت أو اتأخرت
// بترجع للنسخة المحفوظة في snapshot.json. المنيو مش بيفضل فاضي في أي حالة.
import snapshot from "./snapshot.json";
import { fetchDishes, keepDish, MIN_DISHES } from "./mealdb.js";
import { scoreDish, fitToMenu } from "./flavour.js";

export const SNAPSHOT = snapshot;

const withFlavour = (meals) => {
  const scored = meals.map((meal) => {
    const flavour = scoreDish(meal.ingredients);
    return { ...meal, flavour, x: flavour.x, y: flavour.y };
  });
  return fitToMenu(scored);
};

export const snapshotDishes = () => withFlavour(snapshot.meals.filter(keepDish));

// بترجّع { meals, source } — source بيقول للصفحة تعرض حالة "لايف" ولا "نسخة محفوظة"
export async function loadDishes({ signal } = {}) {
  // المنيو بقى الـ API بس، فلو الطلب اتعلّق لازم نرجع للنسخة المحفوظة
  // بدل ما الصفحة تفضل فاضية. 8 ثواني سقف، والصفحة نفسها بتقفل الطلب لما تخرج.
  const ctrl = new AbortController();
  const onAbort = () => ctrl.abort();
  if (signal) signal.addEventListener("abort", onAbort);
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const live = await fetchDishes({ signal: ctrl.signal });
    return { meals: withFlavour(live), source: "live" };
  } catch (err) {
    if (signal && signal.aborted) throw err;
    return { meals: snapshotDishes(), source: "snapshot", reason: String(err && err.message ? err.message : err) };
  } finally {
    clearTimeout(timer);
    if (signal) signal.removeEventListener("abort", onAbort);
  }
}

export function findDish(meals, id) {
  return meals.find((d) => String(d.id) === String(id)) || null;
}

export const MIN = MIN_DISHES;
