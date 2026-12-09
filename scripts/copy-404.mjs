// GitHub Pages serves 404.html for unknown paths. Every real route also gets its
// own directory with an index.html, so the path answers 200 and the app boots
// straight into the page.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";

const routes = ["menu", "story", "reviews", "visit"];

// One directory per dish page. Add the slug here when a dish is added to
// src/content/menu.js.
const detailRoutes = [];

// الأطباق اللايف بتتفتح على رقم الطبق، والنسخة المحفوظة هي اللي بتقولنا الأرقام.
// كل رقم بياخد مجلد بتاعه، عشان الرابط المباشر يرد 200 مش 404.
const snapshot = JSON.parse(readFileSync("src/api/snapshot.json", "utf8"));
const liveRoutes = snapshot.meals.map((meal) => `menu/${meal.id}`);

for (const route of [...routes, ...detailRoutes, ...liveRoutes]) {
  mkdirSync(`docs/${route}`, { recursive: true });
  copyFileSync("docs/index.html", `docs/${route}/index.html`);
}

copyFileSync("docs/index.html", "docs/404.html");
console.log(`docs/404.html plus ${routes.length + detailRoutes.length + liveRoutes.length} route entries written`);
