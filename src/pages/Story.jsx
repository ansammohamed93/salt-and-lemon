import Reveal from "../components/Reveal.jsx";
import DrawLine from "../components/DrawLine.jsx";
import { useLang } from "../hooks/useLang.jsx";
import { photo } from "../content/photos.js";
import "../styles/pages.css";

export default function Story() {
  const { t } = useLang();
  const s = t.story;
  return (
    <section className="page">
      <div className="container">
        <Reveal className="page__head">
          <span className="eyebrow">{s.eyebrow}</span>
          <h1>{s.title}</h1>
          <p>{s.text}</p>
          <DrawLine className="section__rule" />
        </Reveal>

        <div className="story__points">
          {s.points.map((point, i) => (
            <Reveal key={point.title} className="story__point" delay={i * 70}>
              <span className="story__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h2>{point.title}</h2>
              <p>{point.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="story__quote">
          <blockquote>{s.quote}</blockquote>
          <cite>{s.quoteBy}</cite>
        </Reveal>

        <Reveal className="story__room">
          <h2>{s.roomTitle}</h2>
          <p>{s.roomText}</p>
          <div className="story__gallery">
            {s.shots.map((shot, i) => (
              <figure key={shot} className="story__shot">
                <img src={photo("gallery-" + (i + 1))} alt="" loading="lazy" />
                <figcaption>{shot}</figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
