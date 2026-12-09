import { Link } from "react-router-dom";
import { useDishes } from "../hooks/useDishes.js";
import { SNAPSHOT } from "../api/dishes.js";
import { useLang } from "../hooks/useLang.jsx";
import { dishNameAr } from "../content/dish-names.js";
import Reveal from "./Reveal.jsx";

// المنيو اللايف: بيتجيب من الـ API وقت الفتح، ولو فشل بيعرض النسخة المحفوظة.
export default function LiveMenu() {
  const { t, isAr } = useLang();
  const l = t.live;
  const { status, meals, source } = useDishes();

  return (
    <section className="livemenu" id="live">
      <Reveal className="page__head page__head--sub">
        <span className="eyebrow">{l.eyebrow}</span>
        <h2>{l.title}</h2>
        <p>{l.note}</p>
      </Reveal>

      {status !== "ready" ? (
        <div className={"livemenu__state livemenu__state--" + status} role="status" aria-live="polite">
          <span className="livemenu__spinner" aria-hidden="true" />
          <p>{status === "slow" ? l.slow : l.loading}</p>
        </div>
      ) : (
        <>
          {source === "snapshot" ? (
            <p className="livemenu__source">{l.snapshot.replace("{date}", SNAPSHOT.fetchedAt)}</p>
          ) : null}
          <ul className="livemenu__grid">
            {[...meals]
              .sort((a, b) => (a.area === b.area ? a.name.localeCompare(b.name) : a.area.localeCompare(b.area)))
              .map((meal) => (
              <li key={meal.id}>
                <Link to={"/menu/" + meal.id} className="mealcard">
                  <img src={meal.image || meal.imageRemote} alt="" loading="lazy" />
                  <div className="mealcard__body">
                    <h3>{isAr ? dishNameAr(meal.id, meal.name) : meal.name}</h3>
                    {isAr ? <p className="mealcard__en auto">{meal.name}</p> : null}
                    <p className="mealcard__meta">
                      <span>{l.areas[meal.area] || meal.area}</span>
                      <span>{meal.ingredients.length} {l.ingredientsWord}</span>
                    </p>
                    <span className="mealcard__more">{l.seeDish} <span className="arrow" aria-hidden="true">→</span></span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
