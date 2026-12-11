import { Link } from "react-router-dom";
import { hasPlate, platePhoto } from "../content/photos.js";
import { dishName, priceLabel } from "../lib/dish.js";
import { useLang } from "../hooks/useLang.jsx";

// كارت الطبق. الطبق اللي ليه صورة نضيفة بياخد مكانها على لون البراند،
// والباقي كلام بس: سطر اسم وسعر، من غير مربع صورة فاضي.
export default function DishCard({ dish, source, className = "", index = 0 }) {
  const { t, isAr } = useLang();
  const plate = hasPlate(dish);

  return (
    <Link
      className={`dishcard ${plate ? "dishcard--plate" : "dishcard--type"} ${className}`.trim()}
      to={`/menu/${dish.id}`}
      style={{ "--i": index }}
    >
      {plate ? (
        <span className="dishcard__frame">
          <img className="dishcard__img" src={platePhoto(dish.id)} alt="" loading="lazy" decoding="async" />
          <span className="dishcard__price">{priceLabel(dish, t)}</span>
        </span>
      ) : (
        <span className="dishcard__type">
          <span className="dishcard__rule" aria-hidden="true" />
          <span className="dishcard__typeprice">{priceLabel(dish, t)}</span>
        </span>
      )}
      <span className="dishcard__body">
        <strong className="dishcard__name">{dishName(dish, isAr)}</strong>
        {isAr ? <small className="dishcard__alt"><bdi>{dish.name}</bdi></small> : null}
      </span>
    </Link>
  );
}
