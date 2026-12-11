import Reveal from "../components/Reveal.jsx";
import Words from "../motion/Words.jsx";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import "../styles/inner.css";

export default function Reviews() {
  const { t } = useLang();
  const r = t.reviews;
  usePageTitle(`${r.eyebrow} — ${t.common.name}`);

  return (
    <div className="inner">
      <header className="innerband">
        <div className="container">
          <p className="eyebrow">{r.eyebrow}</p>
          <Words as="h1" className="innerband__title" text={r.title} />
        </div>
      </header>
      <div className="container inner__quotes">
        {r.items.map((item, i) => (
          <Reveal key={item.name} delay={i * 80}>
            <blockquote className="reviews__card">
              <span className="reviews__mark" aria-hidden="true">”</span>
              <p>{item.text}</p>
              <footer><strong>{item.name}</strong><small>{item.role}</small></footer>
            </blockquote>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
