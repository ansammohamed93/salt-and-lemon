import { Link } from "react-router-dom";
import ScrollStage from "../motion/ScrollStage.jsx";
import { HERO_SHOTS } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import { site } from "../content/site.js";
import "../styles/hero.css";

// الهيرو: صورة كاملة الشاشة، الكاميرا بتتحرك جواها مع السكرول، وتلات
// لقطات بتتبدل فوق بعض. الكلام بيدخل مع الحركة مش قبلها.
export default function Hero() {
  const { t } = useLang();
  const h = t.hero;

  return (
    <ScrollStage className="hero" height={320} label={h.title}>
      <div className="hero__shots">
        {HERO_SHOTS.map((src, i) => (
          <figure className={`hero__shot hero__shot--${i}`} key={src}>
            <img src={src} alt="" fetchPriority={i === 0 ? "high" : "low"} decoding="async" />
          </figure>
        ))}
        <div className="hero__veil" />
      </div>

      <div className="hero__copy">
        <p className="hero__kicker">{h.kicker}</p>
        <h1 className="hero__title">
          <span className="hero__title-line">{h.title}</span>
        </h1>
        <p className="hero__line">{h.line}</p>
        <div className="hero__actions">
          <Link className="btn btn--ember" to="/menu">{h.cta}</Link>
          <a className="btn btn--ghost btn--light" href={site.order} target="_blank" rel="noreferrer">{h.ctaSecond}</a>
        </div>
      </div>

      <ol className="hero__rail" aria-hidden="true">
        {h.shots.map((caption, i) => (
          <li className={`hero__rail-item hero__rail-item--${i}`} key={caption}>
            <span className="hero__rail-num">{String(i + 1).padStart(2, "0")}</span>
            <span className="hero__rail-line" />
            <span className="hero__rail-cap">{caption}</span>
          </li>
        ))}
      </ol>

      <div className="hero__cue" aria-hidden="true">
        <span>{h.scroll}</span>
        <i />
      </div>
    </ScrollStage>
  );
}
