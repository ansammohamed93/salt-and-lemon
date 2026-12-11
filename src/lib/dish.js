// حاجات عرض الطبق: الاسم بالعربي، الصورة، والسعر.
import { dishNamesAr } from "../content/dish-names.js";

const BASE = import.meta.env.BASE_URL;

export const dishName = (dish, isAr) => (isAr ? dishNamesAr[dish.id] || dish.name : dish.name);

export const localImage = (dish) => `${BASE}${dish.local}`;

// الصورة اللايف من الـ API. ولو الطلب فشل، بترجع للنسخة اللي في الريبو.
export const dishImage = (dish, source) => (source === "saved" ? localImage(dish) : dish.image || localImage(dish));

export const priceLabel = (dish, t) => `${dish.price} ${t.common.currency}`;
