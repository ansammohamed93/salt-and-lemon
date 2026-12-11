import { Link } from "react-router-dom";
import ScrollStage from "../motion/ScrollStage.jsx";
import { useLang } from "../hooks/useLang.jsx";
import { dishName, priceLabel } from "../lib/dish.js";
import { ingredientAr } from "../content/ingredients.js";
import { hasPlate, platePhoto } from "../content/photos.js";
import "../styles/signature.css";

// طبق الشيف: الصورة بتكبر مع السكرول، والمكوّنات بتطلع سطر ورا سطر.
export default function Signature({ dish, source }) {
  const { t, isAr } = useLang();
  const s = t.signature;
  if (!dish) return null;
  const shown = dish.ingredients.slice(0, 6);
  const plate = hasPlate(dish);
  const src = plate ? platePhoto(dish.id) : source === "saved" ? `${import.meta.env.BASE_URL}${dish.local}` : dish.image;

  return (
    <ScrollStage className="signature" height={260} label={s.title}>
      <div className="signature__grid container">
        <div className="signature__copy">
          <p className="eyebrow">{s.eyebrow}</p>
          <h2 className="signature__title">{s.title}</h2>
          <p className="signature__line">{s.line}</p>

          <p className="signature__label">{s.ingredients}</p>
          <ul className="signature__ings">
            {shown.map((ing, i) => (
              <li key={ing.item} style={{ "--i": i }}>
                <span>{isAr ? ingredientAr(ing.item) : ing.item}</span>
                <i />
              </li>
            ))}
          </ul>

          <Link className="morelink" to={`/menu/${dish.id}`}>
            <span>{s.open}</span>
            <i aria-hidden="true" />
          </Link>
        </div>

        <figure className={`signature__figure ${plate ? "is-plate" : ""}`.trim()}>
          <img src={src} alt="" loading="lazy" decoding="async" />
          <figcaption className="signature__plate">
            <strong>{dishName(dish, isAr)}</strong>
            <span>{priceLabel(dish, t)}</span>
          </figcaption>
        </figure>
      </div>
    </ScrollStage>
  );
}
