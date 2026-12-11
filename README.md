# فرن — Forn

Demo site for a burger and pizza restaurant in Alexandria. Vite + React, Arabic and English, light and dark, and a menu that comes from a real food API.

موقع ديمو لمطعم برجر وبيتزا في الإسكندرية. مبني بـ Vite وReact، عربي وإنجليزي، وضع نهاري وليلي، والمنيو جاي من API حقيقي.

---

## Run it / التشغيل

```bash
npm install
npm run dev        # local dev server
npm run build      # builds into docs/
npm run preview    # serves the built site
npm run menu:data  # rebuilds the saved menu and the dish photos from the API
```

The build goes to `docs/` because GitHub Pages serves that folder. `vite.config.js` sets `base: "/salt-and-lemon/"` to match the repo name, so the site lives at `https://ansammohamed93.github.io/salt-and-lemon/` and deep links like `/salt-and-lemon/menu/53099` work. Rename the repo and change `base` to match.

البناء بيطلع في `docs/` لأن ده اللي جيت هاب بيدّمه. `base` في `vite.config.js` لازم يطابق اسم الريبو.

## The menu comes from an API / المنيو من API

`src/api/queries.js` holds the source (TheMealDB, free, no key, `access-control-allow-origin: *`) and the queries that make up each section of the menu. `src/api/normalise.js` turns the API response into the shape the site uses, and the build script `scripts/menu-data.mjs` writes the saved copy in `src/api/snapshot.json` plus the dish photos in `public/img/dish/`.

The page loads the saved menu first, then asks the API for the live one. If the request fails or times out, the saved copy stays on screen, so the menu is never empty. The badge on the menu page says which one you are looking at.

الصفحة بتبدأ بالنسخة المحفوظة، وبعدين بتجيب اللايف. لو الطلب فشل، المحفوظ بيفضل معروض والمنيو مش بيفضل فاضي.

## Where things live / الملفات فين

```
src/
  api/            queries.js (the source), normalise.js (shaping), menu.js (load + fallback), snapshot.json
  sections/       the eleven home sections, one file each
  pages/          Home, Menu, Dish, Story, Reviews, Visit
  motion/         scroll.js (one rAF loop), ScrollStage, Parallax, Marquee, Words
  components/     Header, Footer, Contacts, DishCard, DishPhoto, Reveal
  hooks/          useLang, useTheme, useMenu, useScrollMotion, useScrolled, usePageTitle
  content/        brand.js (the name), site.js (contact), ar/ and en/ copy, dish names, ingredient dictionary
  styles/         variables.css (the palette) plus one stylesheet per section
public/img/       hero shots and dish photos
scripts/          menu-data.mjs, copy-404.mjs
```

**The name** lives in `src/content/brand.js`. Change those two lines and the copy that uses them follows.

**Any wording** is in `src/content/ar/` or `src/content/en/`. **Any colour** is in `src/styles/variables.css`.

**اسم المطعم** في `src/content/brand.js`. أي كلام في `src/content/`، وأي لون في `src/styles/variables.css`.

## The motion / الحركة

One scroll loop in `src/motion/scroll.js` reads position once per frame and writes `--p` (a pinned section's progress) or `--v` (how far an element has crossed the screen) onto the element. The CSS does the rest, so the animation stays in the stylesheet and not in the components. `prefers-reduced-motion` turns it off.

The hero is a pinned stage with three photographic shots; the camera moves inside each one and they hand over to each other as you scroll. The menu rail is pinned and moves sideways with the page, the chef's plate zooms and its ingredients arrive line by line, and the oven section pushes in.
