import { Link } from "react-router-dom";
import DishPhoto from "./DishPhoto.jsx";
import { dishName, priceLabel } from "../lib/dish.js";
import { useLang } from "../hooks/useLang.jsx";

// كارت الطبق: صورة، اسم، وسعر. الصورة بتكبر جوه الكادر عند الهوفر.
export default function DishCard({ dish, source, className = "", index = 0 }) {
  const { t, isAr } = useLang();
  return (
    <Link className={`dishcard ${className}`.trim()} to={`/menu/${dish.id}`} style={{ "--i": index }}>
      <span className="dishcard__frame">
        <DishPhoto dish={dish} source={source} className="dishcard__img" sizes="(max-width: 720px) 90vw, 32vw" />
        <span className="dishcard__price">{priceLabel(dish, t)}</span>
      </span>
      <span className="dishcard__body">
        <strong className="dishcard__name">{dishName(dish, isAr)}</strong>
        {isAr ? <small className="dishcard__alt">{dish.name}</small> : null}
      </span>
    </Link>
  );
}
