import Reveal from "../components/Reveal.jsx";
import Contacts from "../components/Contacts.jsx";
import Words from "../motion/Words.jsx";
import { site } from "../content/site.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/visit-strip.css";

export default function VisitStrip() {
  const { t, isAr } = useLang();
  const v = t.visit;
  return (
    <section className="visitstrip section">
      <div className="container visitstrip__inner">
        <div className="visitstrip__copy">
          <Reveal as="p" className="eyebrow">{v.eyebrow}</Reveal>
          <Words as="h2" className="visitstrip__title" text={v.title} />
        </div>
        <Reveal className="visitstrip__cols" delay={80}>
          <div>
            <span>{v.addressLabel}</span>
            <strong>{isAr ? site.addressAr : site.addressEn}</strong>
          </div>
          <div>
            <span>{v.hoursLabel}</span>
            <strong>{(isAr ? site.hoursAr : site.hoursEn)[0]}</strong>
          </div>
          <div>
            <span>{v.contactLabel}</span>
            <Contacts className="contacts--row" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
