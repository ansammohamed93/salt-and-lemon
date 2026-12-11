// الصور: كلها ملفات في الريبو، مش محتاجة الشبكة.
const BASE = import.meta.env.BASE_URL;

export const photo = (path) => `${BASE}${path}`;

// صور الهيرو الثلاثة: برجر، ساندويتش كوبي، بيتزا.
export const HERO_SHOTS = ["img/hero/53099.jpg", "img/hero/53547.jpg", "img/hero/53140.jpg"].map(photo);

export const dishPhoto = (id) => photo(`img/dish/${id}.jpg`);

// الأطباق اللي صورتها الأصلية نضيفة، فاتقصّت وحطّت على لون البراند.
export const PLATES = new Set([
  "53099", "53014", "53330", "53547", "53016",
  "53010", "53172", "53554", "53261", "53007",
]);

export const hasPlate = (dish) => PLATES.has(String(dish.id));

export const platePhoto = (id) => photo(`img/plate/${id}.jpg`);
