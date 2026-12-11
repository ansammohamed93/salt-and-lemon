import { useRef } from "react";
import { Link, useParams } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import DishCard from "../components/DishCard.jsx";
import Words from "../motion/Words.jsx";
import { useViewVar } from "../hooks/useScrollMotion.js";
import { useLang } from "../hooks/useLang.jsx";
import { useMenu } from "../hooks/useMenu.js";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { dishName, priceLabel } from "../lib/dish.js";
import { ingredientAr, measureAr } from "../content/ingredients.js";
import { site } from "../content/site.js";
import { hasPlate, platePhoto } from "../content/photos.js";
import "../styles/dish.css";

// صفحة الطبق: صورة كبيرة، مكوّنات، طريقة، والطلب.
export default function Dish() {
  const { id } = useParams();
  const { t, isAr } = useLang();
  const { menu, source } = useMenu();
  const ref = useRef(null);
  useViewVar(ref);

  const dish = menu.find((d) => String(d.id) === String(id));
  usePageTitle(dish ? `${dishName(dish, isAr)} — ${t.common.name}` : t.common.name);

  if (!dish) {
    return (
      <div className="container dish__missing">
        <p>{t.dish.notFound}</p>
        <Link className="morelink" to="/menu"><span>{t.dish.back}</span><i aria-hidden="true" /></Link>
      </div>
    );
  }

  const plate = hasPlate(dish);
  const src = plate ? platePhoto(dish.id) : source === "saved" ? `${import.meta.env.BASE_URL}${dish.local}` : dish.image;
  const related = menu.filter((d) => d.section === dish.section && d.id !== dish.id).slice(0, 3);

  return (
    <article className="dish" ref={ref}>
      <div className={`dish__hero ${plate ? "is-plate" : "is-type"}`.trim()}>
        {plate ? (
          <figure className="dish__figure">
            <img src={src} alt="" decoding="async" />
          </figure>
        ) : null}
        <div className="dish__band container">
          <Link className="dish__back" to="/menu">{t.dish.back}</Link>
          <Words as="h1" className="dish__title" text={dishName(dish, isAr)} />
          {isAr ? <p className="dish__alt">{dish.name}</p> : null}
          <ul className="dish__meta">
            <li className="dish__price">{priceLabel(dish, t)}</li>
            <li>{dish.minutes} {t.dish.minutes}</li>
            <li>{t.dish.serves} {dish.serves}</li>
            {dish.area ? <li>{dish.area}</li> : null}
          </ul>
        </div>
      </div>

      <div className="container dish__body">
        <section className={`dish__ings ${isAr ? "is-wide" : ""}`.trim()}>
          <h2>{t.dish.ingredients}</h2>
          <ul>
            {dish.ingredients.map((ing, i) => (
              <Reveal as="li" key={ing.item} delay={Math.min(i * 30, 200)} y={14}>
                <span>{isAr ? ingredientAr(ing.item) : ing.item}</span>
                <em>{isAr ? measureAr(ing.measure) : ing.measure}</em>
              </Reveal>
            ))}
          </ul>
        </section>

        {isAr ? null : (
        <section className="dish__steps">
          <h2>{t.dish.method}</h2>
          <ol>
            {dish.steps.map((step, i) => (
              <Reveal as="li" key={i} delay={Math.min(i * 40, 240)} y={16}>
                <span className="dish__stepnum">{String(i + 1).padStart(2, "0")}</span>
                <p>{step}</p>
              </Reveal>
            ))}
          </ol>
          <p className="dish__source">{t.dish.source}</p>
        </section>
        )}
      </div>

      <div className="dish__order">
        <a className="btn btn--ember" href={`${site.order}${encodeURIComponent(dish.name)}`} target="_blank" rel="noreferrer">
          {t.dish.order}
        </a>
      </div>

      {related.length ? (
        <section className="dish__related container">
          <h2>{t.dish.related}</h2>
          <div className="dish__relatedgrid">
            {related.map((other, i) => (
              <Reveal key={other.id} delay={i * 60}>
                <DishCard dish={other} source={source} index={i} />
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
