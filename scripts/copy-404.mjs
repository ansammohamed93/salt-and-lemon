// GitHub Pages بيقدّم 404.html لأي مسار مش موجود. فبنسجّل كل مسار حقيقي
// كمجلد فيه index.html، والمسار بيرد 200 والتطبيق بيفتح على الصفحة الصح.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";

const routes = ["menu", "story", "reviews", "visit"];

// كل طبق في النسخة المحفوظة بياخد مجلده، عشان رابط الطبق المباشر يرد 200.
const snapshot = JSON.parse(readFileSync("src/api/snapshot.json", "utf8"));
const dishRoutes = snapshot.menu.map((dish) => `menu/${dish.id}`);

for (const route of [...routes, ...dishRoutes]) {
  mkdirSync(`docs/${route}`, { recursive: true });
  copyFileSync("docs/index.html", `docs/${route}/index.html`);
}

copyFileSync("docs/index.html", "docs/404.html");
console.log(`docs/404.html plus ${routes.length + dishRoutes.length} route entries written`);
