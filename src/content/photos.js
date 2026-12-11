// صور الديكور: كلها ملفات في الريبو، مش محتاجة الشبكة.
const BASE = import.meta.env.BASE_URL;

export const photo = (path) => `${BASE}${path}`;

// صور الهيرو الثلاثة بالترتيب: برجر، أجنحة، بيتزا.
export const HERO_SHOTS = ["img/hero/53099.jpg", "img/hero/53557.jpg", "img/hero/53140.jpg"].map(photo);

export const dishPhoto = (id) => photo(`img/dish/${id}.jpg`);
