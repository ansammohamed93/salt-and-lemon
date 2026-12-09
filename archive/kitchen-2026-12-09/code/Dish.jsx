import { Link, Navigate, useParams } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import DrawLine from "../components/DrawLine.jsx";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { dishes, bySlug } from "../content/menu.js";
import { site } from "../content/site.js";
import { dishPhoto } from "../content/photos.js";
import "../styles/menu.css";

export default function Dish() {
  const { slug } = useParams();
  const { t } = useLang();
  const dish = bySlug(slug);
  const copy = dish ? t.dishes[slug] : null;

  usePageTitle(copy ? copy.name + " | " + t.common.name : null);
  if (!dish || !copy) return <Navigate to="/menu" replace />;

  // الأقرب على خريطة الطعم، يعني اللي بيتكمل مع الطبق.
  const pairs = dishes
    .filter((d) => d.slug !== dish.slug)
    .map((d) => ({ d, dist: Math.hypot(d.x - dish.x, d.y - dish.y) }))
    .sort((a, b) => a.dist - b.dist)
    .slice(0, 3)
    .map((x) => x.d);

  const orderHref = site.whatsappOrder + encodeURIComponent(t.visit.form.whatsappIntro + "\n- " + copy.name);

  return (
    <section className="page dish">
      <div className="container">
        <Link to="/menu" className="dish__back">
          <span aria-hidden="true">←</span>
          {t.dish.back}
        </Link>

        <Reveal className="dish__head">
          <span className="eyebrow">{t.menu.categories[dish.cat]}</span>
          <h1>{copy.name}</h1>
          <p>{copy.long}</p>
          <DrawLine className="section__rule" />
        </Reveal>

        <Reveal className="dish__photo">
          <img src={dishPhoto(dish.slug)} alt="" />
        </Reveal>

        <Reveal className="dish__facts">
          <dl>
            <div>
              <dt>{t.dish.priceLabel}</dt>
              <dd dir="auto">{dish.price} {t.menu.currency}</dd>
            </div>
            <div>
              <dt>{t.dish.categoryLabel}</dt>
              <dd>{t.menu.categories[dish.cat]}</dd>
            </div>
            <div>
              <dt>{t.dish.tagsLabel}</dt>
              <dd>{dish.tags.length ? dish.tags.map((tag) => t.menu.tags[tag]).join(" · ") : "—"}</dd>
            </div>
          </dl>
          <div className="dish__actions">
            <a className="btn btn--primary" href={orderHref} target="_blank" rel="noopener noreferrer">{t.dish.orderCta}</a>
            <Link className="btn btn--ghost" to="/menu">{t.dish.menuCta}</Link>
          </div>
        </Reveal>

        <Reveal className="dish__pairs">
          <h2>{t.dish.pairTitle}</h2>
          <p>{t.dish.pairText}</p>
          <div className="dish__pairs-grid">
            {pairs.map((other) => (
              <Link key={other.slug} to={"/menu/" + other.slug} className="pair">
                <span>{t.dishes[other.slug].name}</span>
                <strong dir="auto">{other.price} {t.menu.currency}</strong>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
