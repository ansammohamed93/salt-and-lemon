import { useState } from "react";
import { dishImage, localImage } from "../lib/dish.js";

// صورة الطبق، ولو الـ API مش راضي يرد بترجع للنسخة المحلية.
export default function DishPhoto({ dish, source, className = "", sizes, eager = false }) {
  const [src, setSrc] = useState(dishImage(dish, source));
  return (
    <img
      className={className}
      src={src}
      alt=""
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      sizes={sizes}
      onError={() => {
        const fallback = localImage(dish);
        if (src !== fallback) setSrc(fallback);
      }}
    />
  );
}
