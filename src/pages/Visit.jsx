import { useState } from "react";
import Reveal from "../components/Reveal.jsx";
import DrawLine from "../components/DrawLine.jsx";
import { useLang } from "../hooks/useLang.jsx";
import { site } from "../content/site.js";
import { photo } from "../content/photos.js";
import "../styles/pages.css";

export default function Visit() {
  const { t, isAr } = useLang();
  const v = t.visit;
  const f = v.form;
  const [form, setForm] = useState({ name: "", phone: "", day: "", time: "", guests: "2", notes: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const message =
    f.whatsappIntro + "\n" +
    f.name + ": " + form.name + "\n" +
    f.phone + ": " + form.phone + "\n" +
    f.day + ": " + form.day + "\n" +
    f.time + ": " + form.time + "\n" +
    f.guests + ": " + form.guests +
    (form.notes ? "\n" + f.notes + ": " + form.notes : "");

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (form.name.trim().length < 3) next.name = f.nameShort;
    if (!/^01[0-9]{9}$/.test(form.phone.trim())) next.phone = f.phoneInvalid;
    if (!form.day) next.day = f.required;
    if (!form.time) next.time = f.required;
    setErrors(next);
    if (Object.keys(next).length) return;
    setSent(true);
    window.open(site.whatsappOrder + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  };

  const today = new Date().toISOString().slice(0, 10);

  return (
    <section className="page">
      <div className="container">
        <Reveal className="page__head">
          <span className="eyebrow">{v.eyebrow}</span>
          <h1>{v.title}</h1>
          <p>{v.text}</p>
          <DrawLine className="section__rule" />
        </Reveal>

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
                <dt>{v.phoneLabel}</dt>
                <dd><a href={site.phoneHref} dir="ltr">{site.phone}</a></dd>
              </div>
              <div>
                <dt>{v.emailLabel}</dt>
                <dd><a href={"mailto:" + site.email}>{site.email}</a></dd>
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
              <a className="btn btn--ghost" href={site.mapUrl} target="_blank" rel="noopener noreferrer">{v.mapCta}</a>
            </div>
          </Reveal>

          <Reveal className="visit__book" delay={80}>
            <h2>{v.bookTitle}</h2>
            <p>{v.bookText}</p>

            {sent ? (
              <div className="visit__sent">
                <strong>{f.successTitle}</strong>
                <p>{f.successText}</p>
                <a className="btn btn--primary" href={site.whatsappOrder + encodeURIComponent(message)} target="_blank" rel="noopener noreferrer">
                  {f.successWhatsapp}
                </a>
                <button type="button" className="btn btn--ghost" onClick={() => setSent(false)}>{f.successReset}</button>
              </div>
            ) : (
              <form className="visit__form" onSubmit={submit} noValidate>
                <label>
                  <span>{f.name}</span>
                  <input value={form.name} onChange={set("name")} placeholder={f.namePlaceholder} />
                  {errors.name ? <small>{errors.name}</small> : null}
                </label>
                <label>
                  <span>{f.phone}</span>
                  <input value={form.phone} onChange={set("phone")} placeholder={f.phonePlaceholder} inputMode="tel" dir="ltr" />
                  {errors.phone ? <small>{errors.phone}</small> : null}
                </label>
                <label>
                  <span>{f.day}</span>
                  <input type="date" min={today} value={form.day} onChange={set("day")} />
                  {errors.day ? <small>{errors.day}</small> : null}
                </label>
                <label>
                  <span>{f.time}</span>
                  <select value={form.time} onChange={set("time")}>
                    <option value="">{f.timePlaceholder}</option>
                    {f.times.map((time) => <option key={time} value={time}>{time}</option>)}
                  </select>
                  {errors.time ? <small>{errors.time}</small> : null}
                </label>
                <label>
                  <span>{f.guests}</span>
                  <select value={form.guests} onChange={set("guests")}>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={String(n)}>{n}</option>)}
                  </select>
                </label>
                <label className="visit__wide">
                  <span>{f.notes}</span>
                  <textarea rows="2" value={form.notes} onChange={set("notes")} placeholder={f.notesPlaceholder} />
                </label>
                <button type="submit" className="btn btn--primary visit__wide">{f.submit}</button>
              </form>
            )}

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
  );
}
