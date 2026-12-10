import Reveal from "../components/Reveal.jsx";
import PageHead from "../components/PageHead.jsx";
import Contacts from "../components/Contacts.jsx";
import { useLang } from "../hooks/useLang.jsx";
import { site } from "../content/site.js";
import { photo } from "../content/photos.js";
import "../styles/pages.css";

export default function Visit() {
  const { t, isAr } = useLang();
  const v = t.visit;
  const f = v.form;
  return (
    <>
      <PageHead eyebrow={v.eyebrow} title={v.title} text={v.text} />
      <section className="page">
        <div className="container">
        <Reveal className="visit__photo">
          <img src={photo("gallery-5")} alt="" loading="lazy" />
        </Reveal>

        <div className="visit__grid">
          <Reveal className="visit__card">
            <dl>
              <div>
                <dt>{v.addressLabel}</dt>
                <dd>{isAr ? site.address : site.addressEn}</dd>
              </div>
              <div>
                <dt>{t.footer.contactTitle}</dt>
                <dd><Contacts labels={{ whatsapp: t.common.whatsapp, call: t.common.call, email: t.common.email, map: t.common.map }} /></dd>
              </div>
              <div>
                <dt>{v.hoursLabel}</dt>
                <dd>
                  {v.hours.map((h) => (
                    <span key={h.days} className="visit__hours">
                      <span>{h.days}</span>
                      <strong dir="auto">{h.time}</strong>
                    </span>
                  ))}
                  <span className="visit__note">{v.kitchenNote}</span>
                </dd>
              </div>
            </dl>
            <div className="visit__actions">
              <a className="btn btn--primary" href={site.whatsapp} target="_blank" rel="noopener noreferrer">{t.common.whatsapp}</a>
            </div>
          </Reveal>

          <Reveal className="visit__book" delay={80}>
            <h2>{v.bookTitle}</h2>
            <p>{v.bookText}</p>

            <a
              className="btn btn--primary visit__cta"
              href={site.whatsappOrder + encodeURIComponent(f.whatsappIntro)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {f.cta}
            </a>

            <div className="visit__before">
              <strong>{v.beforeTitle}</strong>
              <ul>
                {v.before.map((line) => <li key={line}>{line}</li>)}
              </ul>
            </div>
          </Reveal>
        </div>
        </div>
      </section>
    </>
  );
}
