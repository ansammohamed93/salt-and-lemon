// مسار الصور: كل الصور في public/img، وبتتحمّل من جذر الموقع على جيت هاب.
export const photo = (name) => import.meta.env.BASE_URL + "img/" + name + ".jpg";
export const dishPhoto = (slug) => photo("dish-" + slug);
