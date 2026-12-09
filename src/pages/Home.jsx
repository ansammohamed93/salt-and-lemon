import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import DrawLine from "../components/DrawLine.jsx";
import Compass from "../components/Compass.jsx";
import { useLang } from "../hooks/useLang.jsx";
import { site } from "../content/site.js";
import { photo } from "../content/photos.js";
import "../styles/home.css";


export default function Home() {
  const { t, isAr } = useLang();
  const h = t.hero;

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <Reveal className="hero__copy">
            <span className="eyebrow">{h.eyebrow}</span>
            <h1>
              <span className="hero__line">{isAr ? h.title : h.title}</span>
            </h1>
            <p>{h.text}</p>
            <div className="hero__actions">
              <Link className="btn btn--primary" to="/menu">{h.ctaMenu}</Link>
              <Link className="btn btn--ghost" to="/visit">{h.ctaBook}</Link>
            </div>
            <DrawLine className="hero__rule" />
          </Reveal>

          <Reveal className="hero__aside" delay={100}>
            <figure className="hero__photo">
              <img src={photo("hero")} alt="" loading="eager" />
            </figure>
            <div className="hero__note">
              <span className="hero__note-dot" aria-hidden="true" />
              <strong>{t.common.openNow}</strong>
              <span>{h.note} · {h.noteSmall}</span>
            </div>
            <div className="hero__rating">
              <strong>{h.ratingValue}</strong>
              <span>{h.ratingLabel}</span>
            </div>
          </Reveal>
        </div>

        <div className="hero__ticker" aria-hidden="true">
          <span>{h.ticker} {h.ticker}</span>
        </div>

        <div className="container">
          <dl className="hero__stats">
            {h.stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section__head">
            <span className="eyebrow">{t.compass.eyebrow}</span>
            <h2>{t.compass.title}</h2>
            <p>{t.compass.text}</p>
          </Reveal>
          <Reveal><Compass /></Reveal>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container storystrip">
          <Reveal className="storystrip__copy">
            <span className="eyebrow">{t.story.eyebrow}</span>
            <h2>{t.story.title}</h2>
            <p>{t.story.text}</p>
            <Link to="/story" className="link-arrow">
              {t.nav.story}
              <span aria-hidden="true">→</span>
            </Link>
          </Reveal>
          <Reveal className="storystrip__quote" delay={80}>
            <blockquote>{t.story.quote}</blockquote>
            <cite>{t.story.quoteBy}</cite>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section__head">
            <span className="eyebrow">{t.reviews.eyebrow}</span>
            <h2>{t.reviews.title}</h2>
          </Reveal>
          <div className="reviewrow">
            {t.reviews.items.map((item, i) => (
              <Reveal key={item.name} className="review" delay={i * 70}>
                <p>{item.text}</p>
                <div className="review__who">
                  <span className="review__initial">{item.initial}</span>
                  <span>
                    <strong>{item.name}</strong>
                    <small>{item.role}</small>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="visitstrip">
        <div className="container visitstrip__inner">
          <Reveal>
            <span className="eyebrow">{t.visit.eyebrow}</span>
            <h2>{t.visit.title}</h2>
            <p>{isAr ? site.address : site.addressEn} · {t.visit.hours.map((h) => `${h.days} ${h.time}`).join(" · ")}</p>
          </Reveal>
          <Reveal delay={80}>
            <Link className="btn btn--primary" to="/visit">{t.common.book}</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
