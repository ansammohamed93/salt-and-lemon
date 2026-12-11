import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import Words from "../motion/Words.jsx";
import Parallax from "../motion/Parallax.jsx";
import { useLang } from "../hooks/useLang.jsx";
import { useMenu } from "../hooks/useMenu.js";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { dishName, priceLabel } from "../lib/dish.js";
import { ingredientAr } from "../content/ingredients.js";
import { hasPlate, platePhoto } from "../content/photos.js";
import { sectionsOf } from "../api/menu.js";
import "../styles/menu.css";

// صفحة المنيو: كلام من أولها لآخرها، والأطباق اللي ليها صورة بتقطع الإيقاع.
export default function Menu() {
  const { t, isAr } = useLang();
  const { menu, source } = useMenu();
  const [only, setOnly] = useState("all");
  usePageTitle(t.menuPage.title);

  const groups = useMemo(() => sectionsOf(menu), [menu]);
  const shown = only === "all" ? groups : groups.filter((g) => g.key === only);

  return (
    <div className="menu-page">
      <header className="menuband">
        <div className="container">
          <p className="eyebrow">{t.menu.eyebrow}</p>
          <Words as="h1" className="menuband__title" text={t.menuPage.title} />
          <p className="menuband__line">{t.menuPage.line}</p>
          <p className="menuband__meta">
            <span>{menu.length} {t.menuPage.count}</span>
            <span className={`menuband__source ${source === "live" ? "is-live" : ""}`}>
              {source === "live" ? t.common.live : t.common.saved}
            </span>
          </p>
        </div>
      </header>

      <nav className="menuchips" aria-label={t.menuPage.title}>
        <div className="container menuchips__inner">
          <button type="button" className={`menuchip ${only === "all" ? "is-on" : ""}`} onClick={() => setOnly("all")}>
            {t.menuPage.all}
          </button>
          {groups.map((group) => (
            <button
              type="button"
              key={group.key}
              className={`menuchip ${only === group.key ? "is-on" : ""}`}
              onClick={() => setOnly(group.key)}
            >
              {t.menuPage.sections[group.key]}
              <small>{group.dishes.length}</small>
            </button>
          ))}
        </div>
      </nav>

      <div className="container menu-page__body">
        {shown.map((group, gi) => (
          <section className="menu-group" key={group.key} id={`group-${group.key}`}>
            <h2 className="menu-group__title">
              <span className="menu-group__index">{String(gi + 1).padStart(2, "0")}</span>
              <span>{t.menuPage.sections[group.key]}</span>
              <i aria-hidden="true" />
            </h2>

            <ul className="menu-group__list">
              {group.dishes.map((dish, i) => {
                const plate = hasPlate(dish);
                return plate ? (
                  <Reveal as="li" className="menuline menuline--plate" key={dish.id} delay={Math.min(i * 40, 200)} y={22}>
                    <Link to={`/menu/${dish.id}`} className="menuline__link">
                      <Parallax className="menuline__plate" shift={46}>
                        <img src={platePhoto(dish.id)} alt="" loading="lazy" decoding="async" />
                      </Parallax>
                      <span className="menuline__body">
                        <strong>{dishName(dish, isAr)}</strong>
                        <small>{dish.name}</small>
                        <em>
                          {dish.ingredients.slice(0, 3).map((ing) => (isAr ? ingredientAr(ing.item) : ing.item)).join(" · ")}
                        </em>
                      </span>
                      <span className="menuline__price">{priceLabel(dish, t)}</span>
                    </Link>
                  </Reveal>
                ) : (
                  <Reveal as="li" className="menuline" key={dish.id} delay={Math.min(i * 25, 160)} y={14}>
                    <Link to={`/menu/${dish.id}`} className="menuline__link">
                      <span className="menuline__body">
                        <strong>{dishName(dish, isAr)}</strong>
                        <small>{dish.name}</small>
                      </span>
                      <span className="menuline__price">{priceLabel(dish, t)}</span>
                    </Link>
                  </Reveal>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
