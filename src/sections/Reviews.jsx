import Reveal from "../components/Reveal.jsx";
import Words from "../motion/Words.jsx";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/reviews.css";

export default function Reviews() {
  const { t } = useLang();
  const r = t.reviews;
  return (
    <section className="reviews section">
      <div className="container">
        <header className="reviews__head">
          <Reveal as="p" className="eyebrow">{r.eyebrow}</Reveal>
          <Words as="h2" className="reviews__title" text={r.title} />
        </header>
        <div className="reviews__grid">
          {r.items.map((item, i) => (
            <Reveal key={item.name} delay={i * 80} y={30}>
              <blockquote className="reviews__card">
                <span className="reviews__mark" aria-hidden="true">”</span>
                <p>{item.text}</p>
                <footer>
                  <strong>{item.name}</strong>
                  <small>{item.role}</small>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
