import { Link } from "react-router-dom";
import { useDishes } from "../hooks/useDishes.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { site } from "../content/site.js";
import { dishNameAr } from "../content/dish-names.js";
import { ingredientAr, measureAr } from "../content/ingredients.js";
import Reveal from "../components/Reveal.jsx";
import DrawLine from "../components/DrawLine.jsx";

// صفحة طبق من المنيو اللايف. المسار بيستخدم رقم الطبق من الـ API.
export default function DishMeal({ id }) {
  const { t, isAr } = useLang();
  const { status, meals, source } = useDishes();
  const meal = meals.find((m) => String(m.id) === String(id));
  const d = t.dish;
  const l = t.live;

  const title = meal ? (isAr ? dishNameAr(meal.id, meal.name) : meal.name) : null;
  usePageTitle(title ? title + " | " + t.common.name : null);

  if (status === "loading" || status === "slow") {
    return (
      <section className="page dish">
        <div className="container">
          <div className="livemenu__state" role="status" aria-live="polite">
            <span className="livemenu__spinner" aria-hidden="true" />
            <p>{status === "slow" ? l.slow : l.loading}</p>
          </div>
        </div>
      </section>
    );
  }

  if (!meal) {
    return (
      <section className="page dish">
        <div className="container">
          <p className="livemenu__source">{l.notFound}</p>
          <Link className="btn btn--ghost" to="/menu">{d.menuCta}</Link>
        </div>
      </section>
    );
  }

  const orderHref = site.whatsappOrder + encodeURIComponent(t.visit.form.whatsappIntro + "\n- " + meal.name);
  const others = meals.filter((m) => m.id !== meal.id).slice(0, 3);
  const drivers = [
    ...meal.flavour.drivers.x.map((x) => ({ ...x, axis: x.x > 0 ? "rich" : "light" })),
    ...meal.flavour.drivers.y.map((y) => ({ ...y, axis: y.y > 0 ? "hot" : "sweet" })),
  ];

  return (
    <section className="page dish">
      <div className="container">
        <Link to="/menu" className="dish__back">
          <span aria-hidden="true">←</span>
          {d.back}
        </Link>

        <Reveal className="dish__head">
          <span className="eyebrow">{l.areas[meal.area] || meal.area} · {l.cats[meal.category] || meal.category}</span>
          <h1>{isAr ? dishNameAr(meal.id, meal.name) : meal.name}</h1>
          {isAr ? <p className="dish__en auto">{meal.name}</p> : null}
          <DrawLine className="section__rule" />
        </Reveal>

        <Reveal className="dish__photo">
          <img src={meal.image || meal.imageRemote} alt="" />
        </Reveal>

        {source === "snapshot" ? (
          <p className="livemenu__source">{l.snapshot.replace("{date}", "2026-12-09")}</p>
        ) : null}

        <Reveal className="meal__facts">
          <dl>
            <div>
              <dt>{d.areaLabel}</dt>
              <dd>{l.areas[meal.area] || meal.area}</dd>
            </div>
            <div>
              <dt>{d.categoryLabel}</dt>
              <dd>{l.cats[meal.category] || meal.category}</dd>
            </div>
            <div>
              <dt>{d.countLabel}</dt>
              <dd>{meal.ingredients.length}</dd>
            </div>
          </dl>
          <div className="dish__actions">
            <a className="btn btn--primary" href={orderHref} target="_blank" rel="noopener noreferrer">{d.orderCta}</a>
            <Link className="btn btn--ghost" to="/menu">{d.menuCta}</Link>
          </div>
        </Reveal>

        <Reveal className="recipe">
          <div className="recipe__head">
            <h2>{l.recipeTitle}</h2>
            <p>{l.recipeNote}</p>
          </div>
          <div className="meal__two">
          <div>
            <h2>{d.ingredientsTitle}</h2>
            <ul className="meal__ingredients">
              {meal.ingredients.map((ing) => (
                <li key={ing.item}>
                  <span>{isAr ? ingredientAr(ing.item) : ing.item}</span>
                  <em dir="auto">{isAr ? measureAr(ing.measure) : ing.measure}</em>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>{d.stepsTitle}</h2>
            <ol className="meal__steps">
              {meal.steps.map((step, i) => (
                <li key={i}><p className="auto">{step}</p></li>
              ))}
            </ol>
          </div>
          </div>
        </Reveal>

        <Reveal className="meal__drivers">
          <h2>{d.driversTitle}</h2>
          <p>{d.driversHint}</p>
          <ul>
            {drivers.map((dr) => (
              <li key={dr.item + dr.axis}>
                <span>{isAr ? ingredientAr(dr.item) : dr.item}</span>
                <em>{d.axes[dr.axis]}</em>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="dish__pairs">
          <h2>{d.moreTitle}</h2>
          <div className="dish__pairs-grid">
            {others.map((other) => (
              <Link key={other.id} to={"/menu/" + other.id} className="pair">
                <span>{isAr ? dishNameAr(other.id, other.name) : other.name}</span>
                <strong>{l.areas[other.area] || other.area}</strong>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
