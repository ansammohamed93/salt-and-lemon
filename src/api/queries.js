// مصدر المنيو: TheMealDB، مجاني ومحتاجش مفتاح، ومسموح من أي أوريجين
// (access-control-allow-origin: *) فالطلب بيشتغل من المتصفح على جيت هاب.
export const BASE = "https://www.themealdb.com/api/json/v1/1";

// كل قسم في المنيو وله استعلاماته. ترتيب الاستعلامات هو ترتيب الأطباق،
// وأول قسم ياخد الطبق هو اللي بيتسجل فيه.
export const SECTIONS = [
  { key: "burgers", queries: [["burger", 4]], limit: 6 },
  { key: "pizza", queries: [["pizza", 3], ["flatbread", 2]], limit: 6 },
  { key: "sandwiches", queries: [["sandwich", 5], ["wrap", 3]], limit: 8 },
  { key: "sides", queries: [["wings", 2], ["fries", 1], ["patatas", 1], ["slaw", 1]], limit: 6 },
  { key: "sweets", queries: [["cheesecake", 2], ["brownie", 1], ["cookie", 1], ["tiramisu", 1]], limit: 6 },
];

// الأطباق اللي بتتصوّر في الهيرو. صورها بتتحفظ مع الريبو عشان أول شاشة
// متستناش الشبكة.
export const HERO_DISHES = ["53099", "53140", "53557"];
