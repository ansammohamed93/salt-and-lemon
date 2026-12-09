// قواعد الطعم في ملف واحد. كل نقطة على البوصلة بتتحسب من مكوّنات الطبق نفسها،
// مفيش طبق بنحطّه بإيدنا. وكل نقطة بنقدر نقول إيه المكوّنات اللي حرّكتها.
//
// المحور الأفقي: خفيف (0) ← دسم (100)
// المحور الرأسي: حلو (0) ← مالح وحار (100)

const RULES = {
  rich: [
    ["butter", 1], ["cream", 1], ["double cream", 1.2], ["cheese", 0.9], ["parmesan", 1],
    ["mozzarella", 0.9], ["feta", 0.7], ["mayonnaise", 1], ["oil", 0.5], ["olive oil", 0.5],
    ["chorizo", 0.9], ["bacon", 0.9], ["pork", 0.9], ["beef", 0.9], ["lamb", 0.9],
    ["coconut milk", 0.9], ["pastry", 0.8], ["puff pastry", 0.9], ["bread", 0.5],
    ["breadcrumbs", 0.5], ["rice", 0.6], ["pasta", 0.6], ["noodle", 0.6], ["potato", 0.6],
    ["flour", 0.4], ["egg", 0.4], ["milk", 0.5], ["yoghurt", 0.3], ["yogurt", 0.3],
    ["stock", 0.3], ["wine", 0.3], ["sausage", 0.8], ["almond", 0.5], ["pine nut", 0.5],
  ],
  light: [
    ["lemon", 1], ["lime", 1], ["vinegar", 1], ["cucumber", 0.8], ["lettuce", 0.8],
    ["celery", 0.7], ["fennel", 0.7], ["parsley", 0.6], ["coriander", 0.5], ["mint", 0.6],
    ["tomato", 0.6], ["spring onion", 0.5], ["radish", 0.6], ["water", 0.4],
    ["green bean", 0.5], ["peas", 0.5], ["capers", 0.4], ["olive", 0.3],
  ],
  savoury: [
    ["chilli", 1], ["chili", 1], ["chilli powder", 1.1], ["harissa", 1.1], ["paprika", 0.7],
    ["pepper", 0.5], ["black pepper", 0.6], ["garlic", 0.7], ["salt", 0.5], ["cumin", 0.6],
    ["coriander seed", 0.5], ["turmeric", 0.4], ["saffron", 0.4], ["fish sauce", 0.9],
    ["soy sauce", 0.8], ["anchovy", 0.7], ["anchovies", 0.7], ["olive", 0.5],
    ["caper", 0.5], ["capers", 0.5], ["smoked", 0.7], ["chorizo", 0.6], ["onion", 0.4],
    ["shallot", 0.4], ["stock", 0.4], ["wine", 0.4], ["parsley", 0.2],
  ],
  sweet: [
    ["sugar", 1], ["honey", 1], ["date", 0.9], ["dates", 0.9], ["chocolate", 1],
    ["vanilla", 0.8], ["cinnamon", 0.6], ["banana", 0.9], ["strawberry", 0.9],
    ["condensed milk", 1], ["syrup", 0.9], ["jam", 0.9], ["raisin", 0.7],
    ["orange", 0.4], ["apple", 0.5], ["nutmeg", 0.5],
  ],
};


// نفس القواعد بالعربي، عشان أطباق المطبخ توصف بالعربي في ملفات المحتوى.
// بنستخدم مطابقة نصية، فبنشيل الكلمات اللي بتتقاطع مع غيرها (زيتون مش زيت).
const AR = {
  rich: [
    ["زبدة", 1], ["زبده", 1], ["قشطة", 1], ["قشده", 1], ["كريمة", 0.8], ["جبنة", 0.9], ["جبن", 0.9],
    ["بارميزان", 1], ["موتزاريلا", 0.9], ["مايونيز", 1], ["زيت زيتون", 0.5], ["زيت", 0.5],
    ["لحم", 0.9], ["ضاني", 0.9], ["ريش", 0.9], ["سجق", 0.8], ["كبدة", 0.8], ["أفوكادو", 0.6],
    ["مكرونة", 0.6], ["أرز", 0.6], ["عيش", 0.5], ["خبز", 0.5], ["بطاطس", 0.6], ["طحينة", 0.6],
    ["حليب", 0.5], ["بيض", 0.4], ["لوز", 0.5], ["صنوبر", 0.5], ["باذنجان", 0.4], ["حمص", 0.5],
  ],
  light: [
    ["ليمون", 1], ["خل", 1], ["خيار", 0.8], ["خس", 0.8], ["جرجير", 0.7], ["شمر", 0.7],
    ["بقدونس", 0.6], ["كسبرة", 0.5], ["نعناع", 0.6], ["طماطم", 0.6], ["فجل", 0.6],
    ["ماء", 0.4], ["بازلاء", 0.5], ["فاصوليا", 0.5], ["برتقال", 0.4],
  ],
  savoury: [
    ["شطة", 1], ["شطه", 1], ["حراق", 1.1], ["هريسة", 1.1], ["بابريكا", 0.7], ["فلفل", 0.6],
    ["كمون", 0.6], ["توم", 0.7], ["ثوم", 0.7], ["ملح", 0.5], ["كركم", 0.4], ["زعفران", 0.4],
    ["أنشوجة", 0.7], ["مستردة", 0.6], ["مخلل", 0.6], ["مدخن", 0.7], ["مشوي", 0.5],
    ["بصل", 0.4], ["صويا", 0.8], ["دقة", 0.8], ["زيتون", 0.5],
  ],
  sweet: [
    ["سكر", 1], ["عسل", 1], ["تمر", 0.9], ["بلح", 0.9], ["شوكولاتة", 1], ["فانيليا", 0.8],
    ["قرفة", 0.6], ["موز", 0.9], ["فراولة", 0.9], ["لبن مكثف", 1], ["سيرب", 0.9],
    ["مربى", 0.9], ["زبيب", 0.7], ["تفاح", 0.5], ["جوزة الطيب", 0.5],
  ],
};

for (const key of Object.keys(AR)) RULES[key] = RULES[key].concat(AR[key]);

const normalise = (s) => String(s || "").toLowerCase().trim();

function weightsFor(item) {
  const text = normalise(item);
  const out = { rich: 0, light: 0, savoury: 0, sweet: 0 };
  for (const key of Object.keys(RULES)) {
    for (const [token, weight] of RULES[key]) {
      if (text.includes(token)) out[key] += weight;
    }
  }
  return out;
}

// tanh بيمنع أي طبق إنه يطلع بره الخريطة لو عنده مكوّنات كتير
const spread = (sum) => 50 + 50 * Math.tanh(sum / 3);

export function scoreDish(ingredients = []) {
  let x = 0;
  let y = 0;
  const drivers = [];

  for (const ing of ingredients) {
    const item = typeof ing === "string" ? ing : ing.item;
    const w = weightsFor(item);
    const dx = w.rich - w.light;
    const dy = w.savoury - w.sweet;
    x += dx;
    y += dy;
    if (Math.abs(dx) + Math.abs(dy) > 0) {
      drivers.push({ item, x: dx, y: dy });
    }
  }

  const byX = [...drivers].sort((a, b) => Math.abs(b.x) - Math.abs(a.x)).filter((d) => Math.abs(d.x) > 0).slice(0, 3);
  const byY = [...drivers].sort((a, b) => Math.abs(b.y) - Math.abs(a.y)).filter((d) => Math.abs(d.y) > 0).slice(0, 3);

  return {
    x: Math.round(spread(x)),
    y: Math.round(spread(y)),
    drivers: { x: byX, y: byY },
  };
}

export function axisWord(axis, value, words) {
  // words = { min, max } من ملف اللغة
  return value <= 50 ? words.min : words.max;
}

// الأطباق كلها مالح وحار شوية، فلو سيبنا الأرقام الخام هتتكدس فوق بعضها.
// بنفرد النقاط على الخريطة بالنسبة لمدى المنيو نفسه، وبنكتب المدى على المحور
// عشان يبان إن الخريطة نسبية للمنيو الحالي مش مقياس مطلق.
export function fitToMenu(scored = []) {
  if (!scored.length) return [];
  const xs = scored.map((d) => d.x);
  const ys = scored.map((d) => d.y);
  const span = (arr) => {
    const lo = Math.min(...arr);
    const hi = Math.max(...arr);
    return hi - lo < 1 ? [lo - 1, hi + 1] : [lo, hi];
  };
  const [x0, x1] = span(xs);
  const [y0, y1] = span(ys);
  const map = (v, lo, hi) => Math.round(6 + ((v - lo) / (hi - lo)) * 88);
  const out = scored.map((d) => ({ ...d, x: map(d.x, x0, x1), y: map(d.y, y0, y1) }));
  // لو طبقين وقعوا على نفس النقطة بالظبط، بنزحّ واحد منهم 3 وحدات عشان
  // يفضلوا قابلين للنقر، والترتيب ثابت مش عشوائي.
  const seen = new Map();
  for (const d of out) {
    const key = `${d.x}:${d.y}`;
    const n = seen.get(key) || 0;
    seen.set(key, n + 1);
    if (n > 0) {
      d.x = Math.min(97, Math.max(3, d.x + (n % 2 ? 3 : -3) * Math.ceil(n / 2)));
    }
  }
  return out;
}
