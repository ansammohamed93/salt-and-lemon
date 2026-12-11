import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import Words from "../motion/Words.jsx";
import { useLang } from "../hooks/useLang.jsx";
import { useMenu } from "../hooks/useMenu.js";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { dishName, priceLabel } from "../lib/dish.js";
import { ingredientAr } from "../content/ingredients.js";
import { hasPlate, platePhoto } from "../content/photos.js";
import { sectionsOf } from "../api/menu.js";
import "../styles/menu.css";

// صفحة المنيو: كل جروب بيفتح بطبق بصورة على لون البراند، وبعده سطور كلام
// الاسم والسعر على نفس السطر بينهم نقط، عشان العين تمشي من غير ما تتوه.
export default function Menu() {
  const { t, isAr } = useLang();
  const { menu, source } = useMenu();
  const [only, setOnly] = useState("all");
  usePageTitle(t.menuPage.title);

  const groups = useMemo(() => sectionsOf(menu), [menu]);
  const shown = only === "all" ? groups : groups.filter((g) => g.key === only);
  const ingredients = (dish) =>
    dish.ingredients.slice(0, 3).map((ing) => (isAr ? ingredientAr(ing.item) : ing.item)).join(" · ");

  return (
    <div className="menu-page">
      <header className="menuband">
        <div className="container menuband__grid">
          <div className="menuband__main">
            <Words as="h1" className="menuband__title" text={t.menuPage.title} />
          </div>
          <div className="menuband__aside">
            <p className="eyebrow">{t.menu.eyebrow}</p>
            <p className="menuband__line">{t.menuPage.line}</p>
            <p className="menuband__meta">
              <span>
                {menu.length} {t.menuPage.count}
              </span>
              <span className={`menuband__source ${source === "live" ? "is-live" : ""}`}>
                {source === "live" ? t.common.live : t.common.saved}
              </span>
            </p>
          </div>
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
        {shown.map((group, gi) => {
          const featured = group.dishes.find((dish) => hasPlate(dish));
          const lines = group.dishes.filter((dish) => dish !== featured);
          return (
            <section className="menu-group" key={group.key} id={`group-${group.key}`}>
              <h2 className="menu-group__title">
                <span className="menu-group__index">{String(gi + 1).padStart(2, "0")}</span>
                <span>{t.menuPage.sections[group.key]}</span>
                <i aria-hidden="true" />
              </h2>

              {featured ? (
                <Link className="menufeature" to={`/menu/${featured.id}`}>
                  <span className="menufeature__plate">
                    <img src={platePhoto(featured.id)} alt="" loading="lazy" decoding="async" />
                  </span>
                  <span className="menufeature__body">
                    <strong>{dishName(featured, isAr)}</strong>
                    <small><bdi>{featured.name}</bdi></small>
                    <em>{ingredients(featured)}</em>
                  </span>
                  <span className="menufeature__price">{priceLabel(featured, t)}</span>
                </Link>
              ) : null}

              <ul className="menu-group__list">
                {lines.map((dish, i) => (
                  <Reveal as="li" className="menuline" key={dish.id} delay={Math.min(i * 22, 140)} y={12}>
                    <Link to={`/menu/${dish.id}`} className="menuline__link">
                      <span className="menuline__head">
                        <strong>{dishName(dish, isAr)}</strong>
                        <i className="menuline__lead" aria-hidden="true" />
                        <span className="menuline__price">{priceLabel(dish, t)}</span>
                      </span>
                      <small className="menuline__en"><bdi>{dish.name}</bdi></small>
                    </Link>
                  </Reveal>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
