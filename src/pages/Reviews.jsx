import Reveal from "../components/Reveal.jsx";
import PageHead from "../components/PageHead.jsx";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/pages.css";

export default function Reviews() {
  const { t } = useLang();
  const r = t.reviews;
  return (
    <>
      <PageHead eyebrow={r.eyebrow} title={r.title} />
      <section className="page">
        <div className="container">
          <div className="reviews__grid">
          {r.items.map((item, i) => (
            <Reveal key={item.name} className="review review--page" delay={i * 70}>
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
    </>
  );
}
