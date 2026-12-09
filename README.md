# Smile Line — سمايل لاين

Demo site for a dental clinic in Alexandria. Built with Vite and React, five pages, Arabic and English, light and dark.

موقع ديمو لعيادة أسنان في الإسكندرية. مبني بـ Vite وReact، خمس صفحات، عربي وإنجليزي، وضع نهاري وليلي.

---

## Run it / التشغيل

```bash
npm install
npm run dev      # local dev server
npm run build    # builds into docs/
npm run preview  # serves the built site
```

The build goes to `docs/` because that folder is what GitHub Pages serves. `vite.config.js` sets `base: "/smile-line/"` to match the repo name, so the site lives at `https://ansammohamed93.github.io/smile-line/` and deep links like `/smile-line/services` work. If you rename the repo, change `base` to the new name.

البناء بيطلع في مجلد `docs/` لأن ده اللي GitHub Pages بيقدّمه. لو غيّرتي اسم الريبو، غيّري `base` في `vite.config.js` لنفس الاسم.

## Where things live / الملفات فين

```
src/
  components/     Header, Hero, Stats, ServicesGrid, ServiceIcon, BeforeAfter,
                  TestimonialCard, ContactCard, WhatsAppFloat, Footer, DrawLine, Reveal
  pages/          Home, Services, About, Testimonials, Contact
  content/        all the text, split by language and by section
    ar/           hero.js, services.js, about.js, doctors.js, testimonials.js,
                  contact.js, footer.js, nav.js, common.js, booking.js
    en/           the same files in English
    images.js     every image path in one place
  hooks/          useLang, useTheme, useScrollSpy, useScrolled, useDragLine
  styles/         variables.css plus one stylesheet per component
public/images/    the photos and the logo
scripts/          copy-404.mjs, copies index.html to 404.html after each build
```

**To change any wording**, edit the file for that section under `src/content/ar/` or `src/content/en/`. Nothing is hard-coded inside the components.

**To change any colour**, edit `src/styles/variables.css`. The whole palette is there: surfaces, text, the mint primary, and the radius and shadow tokens.

**لتغيير أي كلام**، عدّلي الملف الخاص بالقسم في `src/content/ar/` أو `src/content/en/`. مفيش نص مكتوب جوه الكومبوننتس.
**لتغيير أي لون**، كل الپاليت في `src/styles/variables.css`.

## The idea / الفكرة

One drawn line runs through the site. In the hero it is the handle of a before/after slider: drag it and the clinic resolves from the plain room to the finished one. The same line then draws itself under every section heading as you scroll.

خط واحد مرسوم بيمشي في الموقع كله. في أول الصفحة هو مقبض سلايدر قبل/بعد: اسحبه والصورة تتغيّر من الغرفة قبل التطوير لبعده. ونفس الخط بيرسم نفسه تحت كل عنوان قسم وانت بتنزلي.

## Notes / ملاحظات

- Motion respects `prefers-reduced-motion`.
- The language and theme choices are remembered in `localStorage` under `smile-line:lang` and `smile-line:theme`.
- Phone and email in `src/content/*/contact.js` are placeholders for the demo.
