// الواجهة اللي الصفحات بتكلّمها: بتحاول تجيب لايف، ولو فشلت بترجع
// للنسخة المحفوظة اللي في الريبو. المنيو مش بيفضل فاضي في أي حالة.
import snapshot from "./snapshot.json";
import { fetchMenu } from "./normalise.js";

const CACHE_KEY = "forn:menu:v1";
const CACHE_TTL = 1000 * 60 * 30;

// أسعار الديمو: بنختار من سلّم لكل قسم بمفتاح رقم الطبق، فالطبق بياخد
// نفس السعر كل مرة، ومفيش سعر مكتوب بإيد في الكود.
const PRICES = {
  burgers: [115, 125, 135, 145, 155],
  pizza: [155, 170, 185, 200],
  sandwiches: [85, 95, 105, 115],
  sides: [45, 55, 65],
  sweets: [70, 80, 90],
};

function hash(id) {
  let h = 0;
  for (let i = 0; i < id.length; i += 1) h = (h * 31 + id.charCodeAt(i)) % 9973;
  return h;
}

export function priceOf(dish) {
  const ladder = PRICES[dish.section] || PRICES.burgers;
  return ladder[hash(dish.id) % ladder.length];
}

function withPrice(menu) {
  return menu.map((dish) => ({ ...dish, price: priceOf(dish) }));
}

export const FALLBACK = withPrice(snapshot.menu);

function readCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw);
    if (Date.now() - saved.at > CACHE_TTL) return null;
    return saved.menu;
  } catch (err) {
    return null;
  }
}

function writeCache(menu) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), menu }));
  } catch (err) {
    /* التخزين ممتلئ أو مقفول، مش مشكلة */
  }
}

// بترجّع { menu, source }. source بيقول للصفحة تعرض "لايف" ولا "محفوظ".
export async function loadMenu({ signal } = {}) {
  const cached = readCache();
  if (cached) return { menu: cached, source: "live" };
  const ctrl = new AbortController();
  const stop = setTimeout(() => ctrl.abort(), 8000);
  const relay = () => ctrl.abort();
  if (signal) signal.addEventListener("abort", relay);
  try {
    const menu = await fetchMenu({ signal: ctrl.signal });
    if (menu.length < 12) throw new Error("menu too short");
    const priced = withPrice(menu);
    writeCache(priced);
    return { menu: priced, source: "live" };
  } catch (err) {
    if (signal && signal.aborted) throw err;
    return { menu: FALLBACK, source: "saved" };
  } finally {
    clearTimeout(stop);
    if (signal) signal.removeEventListener("abort", relay);
  }
}

export function dishById(menu, id) {
  return menu.find((d) => String(d.id) === String(id)) || null;
}

export function sectionsOf(menu) {
  const order = ["burgers", "pizza", "sandwiches", "sides", "sweets"];
  return order
    .map((key) => ({ key, dishes: menu.filter((d) => d.section === key) }))
    .filter((s) => s.dishes.length);
}
