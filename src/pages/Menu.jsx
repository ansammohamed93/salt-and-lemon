import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import DishPhoto from "../components/DishPhoto.jsx";
import Words from "../motion/Words.jsx";
import { useLang } from "../hooks/useLang.jsx";
import { useMenu } from "../hooks/useMenu.js";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { dishName, priceLabel } from "../lib/dish.js";
import { ingredientAr } from "../content/ingredients.js";
import { sectionsOf } from "../api/menu.js";
import "../styles/menu.css";

// صفحة المنيو: كل الأطباق، مقسّمة على أقسام، وكل طبق بيفتح صفحته.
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
        {shown.map((group) => (
          <section className="menu-group" key={group.key}>
            <h2 className="menu-group__title">
              <span>{t.menuPage.sections[group.key]}</span>
              <i aria-hidden="true" />
            </h2>
            <ul className="menu-group__list">
              {group.dishes.map((dish, i) => (
                <Reveal as="li" key={dish.id} delay={Math.min(i * 40, 240)} y={18}>
                  <Link className="menrow" to={`/menu/${dish.id}`}>
                    <span className="menrow__photo">
                      <DishPhoto dish={dish} source={source} sizes="120px" />
                    </span>
                    <span className="menrow__body">
                      <strong>{dishName(dish, isAr)}</strong>
                      <small>
                        {dish.ingredients.slice(0, 3).map((ing) => (isAr ? ingredientAr(ing.item) : ing.item)).join(" · ")}
                      </small>
                    </span>
                    <span className="menrow__price">{priceLabel(dish, t)}</span>
                    <span className="menrow__arrow" aria-hidden="true" />
                  </Link>
                </Reveal>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
