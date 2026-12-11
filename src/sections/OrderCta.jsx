import Reveal from "../components/Reveal.jsx";
import Words from "../motion/Words.jsx";
import { site } from "../content/site.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/order.css";

export default function OrderCta() {
  const { t } = useLang();
  const o = t.order;
  return (
    <section className="ordercta">
      <div className="container ordercta__inner">
        <Words as="h2" className="ordercta__title" text={o.title} />
        <Reveal as="p" className="ordercta__line" delay={80}>{o.line}</Reveal>
        <Reveal delay={140}>
          <a className="btn btn--ink" href={site.order} target="_blank" rel="noreferrer">{o.cta}</a>
        </Reveal>
      </div>
    </section>
  );
}
