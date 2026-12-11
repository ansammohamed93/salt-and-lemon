import { Link } from "react-router-dom";
import ScrollStage from "../motion/ScrollStage.jsx";
import { hasPlate, platePhoto } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import { dishName, priceLabel } from "../lib/dish.js";
import "../styles/rail.css";

// شريط أفقي بيتحرك مع النزول: أطباق المنيو اللي ليها صورة، على لون البراند.
export default function Rail({ menu }) {
  const { t, isAr } = useLang();
  const r = t.rail;
  const dishes = menu.filter(hasPlate).slice(0, 10);

  return (
    <ScrollStage className="rail" height={240} label={r.title}>
      <div className="rail__head container">
        <p className="eyebrow">{r.eyebrow}</p>
        <h2>{r.title}</h2>
        <span className="rail__hint">{r.hint}</span>
      </div>

      <div className="rail__viewport" dir="ltr">
        <ul className="rail__track">
          {dishes.map((dish, i) => (
            <li className="rail__item" key={dish.id}>
              <Link to={`/menu/${dish.id}`}>
                <span className="rail__frame">
                  <img src={platePhoto(dish.id)} alt="" loading="lazy" decoding="async" />
                  <span className="rail__num">{String(i + 1).padStart(2, "0")}</span>
                </span>
                <span className="rail__meta">
                  <strong dir={isAr ? "rtl" : "ltr"}>{dishName(dish, isAr)}</strong>
                  <small>{priceLabel(dish, t)}</small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </ScrollStage>
  );
}
