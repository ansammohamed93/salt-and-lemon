// الأطباق الأربعتاشر اللي كانت في src/content/menu.js قبل ما تتشال.
// نفس الشكل القديم بالظبط، عشان ترجع زي ما كانت.
export const dishes = [
  { slug: "shakshuka", cat: "breakfast", price: "95", x: 41, y: 75, tags: ["spicy"] },
  { slug: "harvest-bowl", cat: "breakfast", price: "130", x: 19, y: 46, tags: ["vegan", "best"] },
  { slug: "avocado-toast", cat: "breakfast", price: "115", x: 35, y: 56, tags: [] },
  { slug: "fennel-salad", cat: "mezze", price: "110", x: 4, y: 39, tags: ["vegan"] },
  { slug: "mixed-grill", cat: "mezze", price: "320", x: 91, y: 71, tags: ["best"] },
  { slug: "ribeye", cat: "mezze", price: "380", x: 95, y: 59, tags: [] },
  { slug: "burger", cat: "mezze", price: "165", x: 81, y: 66, tags: [] },
  { slug: "pizza", cat: "mezze", price: "175", x: 65, y: 63, tags: [] },
  { slug: "pesto-pasta", cat: "mezze", price: "145", x: 56, y: 54, tags: [] },
  { slug: "sourdough", cat: "mezze", price: "45", x: 31, y: 67, tags: ["vegan"] },
  { slug: "pancakes", cat: "sweets", price: "120", x: 68, y: 4, tags: ["sweet"] },
  { slug: "french-toast", cat: "sweets", price: "130", x: 79, y: 1, tags: ["sweet", "new"] },
  { slug: "latte", cat: "coffee", price: "65", x: 39, y: 21, tags: [] },
  { slug: "flat-white", cat: "coffee", price: "70", x: 49, y: 17, tags: ["best"] },
];

export const categoryOrder = ["breakfast", "mezze", "sweets", "coffee"];

export const bySlug = (slug) => dishes.find((dish) => dish.slug === slug) || null;
