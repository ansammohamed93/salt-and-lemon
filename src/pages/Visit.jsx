import Reveal from "../components/Reveal.jsx";
import Contacts from "../components/Contacts.jsx";
import Words from "../motion/Words.jsx";
import { site } from "../content/site.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import "../styles/inner.css";

export default function Visit() {
  const { t, isAr } = useLang();
  const v = t.visit;
  usePageTitle(`${v.eyebrow} — ${t.common.name}`);

  return (
    <div className="inner">
      <header className="innerband">
        <div className="container">
          <p className="eyebrow">{v.eyebrow}</p>
          <Words as="h1" className="innerband__title" text={v.title} />
        </div>
      </header>
      <div className="container inner__cols">
        <Reveal className="inner__col">
          <span>{v.addressLabel}</span>
          <strong>{isAr ? site.addressAr : site.addressEn}</strong>
          <a href={site.map} target="_blank" rel="noreferrer">{isAr ? "الخريطة" : "Map"}</a>
        </Reveal>
        <Reveal className="inner__col" delay={70}>
          <span>{v.hoursLabel}</span>
          <strong>{(isAr ? site.hoursAr : site.hoursEn)[0]}</strong>
        </Reveal>
        <Reveal className="inner__col" delay={140}>
          <span>{v.contactLabel}</span>
          <a href={site.phoneHref} dir="ltr">{site.phone}</a>
          <Contacts className="contacts--row" />
        </Reveal>
      </div>
    </div>
  );
}
