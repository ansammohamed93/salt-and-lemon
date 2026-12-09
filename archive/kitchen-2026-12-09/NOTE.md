# مطبخنا، محفوظ مش محذوف

الأطباق الأربعتاشر بتاعة المطبخ، وأوصافها، وصورها، اتشالت من الموقع في
**9 ديسمبر 2026** بطلب من صاحبة المكان. المنيو بقى المنيو اللايف بتاع الـ API
بس، وصفحات أطباق الـ API الـ23 زي ما هي.

الحاجة اللي هنا محفوظة عشان ترجع في دقايق لو غيّرت رأيها، ومش جزء من البيلد:
مجلد `archive/` بره `src/` و`public/`، فمش بيتحط في `docs/`.

## اللي هنا

- `code/menu-dishes.js` — الـ 14 طبق زي ما كانوا في `src/content/menu.js`
  (السعر، القسم، مكانهم على البوصلة، والتاجات)، ومعاهم `categoryOrder` و`bySlug`.
- `code/dishes-ar.js` و`code/dishes-en.js` — الاسم والوصف القصير والطويل لكل طبق،
  زي ما كانوا في `src/content/ar/dishes.js` و`src/content/en/dishes.js`.
- `code/Dish.jsx` — صفحة الطبق الواحد اللي كانت على `/menu/:slug` للنصوص.
- `photos/dish-*.jpg` — الـ 14 صورة اللي كانت في `public/img/`.

## إزاي ترجع

1. رجّع الملفات لمكانها الأصلي:
   `code/menu-dishes.js` → `src/content/menu.js` (مع `moods` اللي فيه دلوقتي)،
   `code/dishes-ar.js` → `src/content/ar/dishes.js`،
   `code/dishes-en.js` → `src/content/en/dishes.js`،
   `code/Dish.jsx` → `src/pages/Dish.jsx`،
   و`photos/*.jpg` → `public/img/`.
2. في `src/pages/DishRoute.jsx` رجّع السطر اللي بيختار `<Dish />` لغير الأرقام.
3. رجّع قسم «من مطبخنا» في `src/pages/Home.jsx`، وقائمة الأقسام في `src/pages/Menu.jsx`،
   ومفاتيح `signatures` و`dishes` في `src/content/ar|en/index.js`،
   و`"14"` في إحصائيات الهيرو، وستايلات `.signature*` في `src/styles/home.css`.

كل ده كان موجود قبل 9 ديسمبر 2026، فالتاريخ بيقول شكله بالظبط لو احتاجت ترجيع حرفي.
