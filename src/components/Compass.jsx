import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { moods } from "../content/menu.js";
import { site } from "../content/site.js";
import { useLang } from "../hooks/useLang.jsx";
import { useDishes } from "../hooks/useDishes.js";
import { dishNameAr } from "../content/dish-names.js";
import "../styles/compass.css";

// الفكرة الوحيدة في الموقع: خريطة طعم للمنيو اللايف. كل نقطة طبق من الـ API،
// ومكانها بيتحسب من مكوّناته مش من تقديرنا. حرّك المؤشر، يعرّفك أقرب طبق،
// وتقدر تجمّع أطباقك وتبعتها على واتساب كأسماء (مفيش أسعار في المنيو اللايف).
export default function Compass() {
  const { t, isAr } = useLang();
  const c = t.compass;
  const { status, meals } = useDishes();
  const [pos, setPos] = useState({ x: 32, y: 44 });
  const [plate, setPlate] = useState([]);
  const padRef = useRef(null);
  const plateRef = useRef(null);
  const dragging = useRef(false);

  // زر واتساب العائم بيتغطى وهو فوق طبق البوصلة، فبنسيبه يختفي هنا
  useEffect(() => {
    const el = plateRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const io = new IntersectionObserver(
      ([entry]) => document.body.classList.toggle("wa-float-off", entry.isIntersecting),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      document.body.classList.remove("wa-float-off");
    };
  }, [status]);

  const dishes = useMemo(
    () =>
      meals.map((meal) => ({
        id: String(meal.id),
        x: meal.x,
        y: meal.y,
        name: isAr ? dishNameAr(meal.id, meal.name) : meal.name,
        english: meal.name,
        area: t.live.areas[meal.area] || meal.area,
        count: meal.ingredients.length,
      })),
    [meals, t.live.areas, isAr]
  );

  const nearest = useMemo(() => {
    if (!dishes.length) return null;
    let best = dishes[0];
    let bestD = Infinity;
    for (const dish of dishes) {
      const d = Math.hypot(dish.x - pos.x, dish.y - pos.y);
      if (d < bestD) { bestD = d; best = dish; }
    }
    return { dish: best, match: Math.max(0, Math.min(100, Math.round(100 - bestD * 0.9))) };
  }, [dishes, pos]);

  const moveTo = (clientX, clientY) => {
    const pad = padRef.current;
    if (!pad) return;
    const r = pad.getBoundingClientRect();
    const x = ((clientX - r.left) / r.width) * 100;
    const y = ((clientY - r.top) / r.height) * 100;
    setPos({ x: Math.min(100, Math.max(0, x)), y: Math.min(100, Math.max(0, y)) });
  };

  const onDown = (e) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    moveTo(e.clientX, e.clientY);
  };
  const onMove = (e) => { if (dragging.current) moveTo(e.clientX, e.clientY); };
  const onUp = (e) => {
    dragging.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
  };
  const onKey = (e) => {
    const step = 6;
    const keys = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    const delta = keys[e.key];
    if (!delta) return;
    e.preventDefault();
    setPos((p) => ({
      x: Math.min(100, Math.max(0, p.x + delta[0])),
      y: Math.min(100, Math.max(0, p.y + delta[1])),
    }));
  };

  const add = (id) => setPlate((p) => (p.includes(id) ? p.filter((s) => s !== id) : [...p, id]));
  const onPlate = (id) => plate.includes(id);

  const lines = plate.map((id) => "- " + (dishes.find((d) => d.id === id)?.name || id));
  const orderHref = site.whatsappOrder + encodeURIComponent(c.orderIntro + "\n" + lines.join("\n"));

  return (
    <div className="compass">
      <div className="compass__map" dir="ltr">
        <span className="compass__axis compass__axis--top">{c.axes.sweet}</span>
        <span className="compass__axis compass__axis--bottom">{c.axes.savoury}</span>
        <span className="compass__axis compass__axis--start">{c.axes.light}</span>
        <span className="compass__axis compass__axis--end">{c.axes.rich}</span>

        <div
          ref={padRef}
          className="compass__pad"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          {dishes.map((dish) => (
            <span
              key={dish.id}
              className={"compass__dot" + (nearest && dish.id === nearest.dish.id ? " is-near" : "") + (onPlate(dish.id) ? " is-on" : "")}
              style={{ left: dish.x + "%", top: dish.y + "%" }}
              title={dish.name}
            />
          ))}
          <div className="compass__marker" style={{ left: pos.x + "%", top: pos.y + "%" }}>
            <button
              type="button"
              className="compass__handle"
              onKeyDown={onKey}
              aria-label={c.compassLabel}
              aria-valuetext={nearest ? nearest.dish.name : ""}
            />
          </div>
        </div>
      </div>

      <div className="compass__panel">
        {status !== "ready" || !nearest ? (
          <div className="compass__result">
            <span className="compass__result-label">{c.closestLabel}</span>
            <strong>{status === "slow" ? t.live.slow : t.live.loading}</strong>
          </div>
        ) : (
          <div className="compass__result">
            <span className="compass__result-label">{c.closestLabel}</span>
            <strong>{nearest.dish.name}</strong>
            {isAr ? <p className="compass__english" dir="ltr">{nearest.dish.english}</p> : null}
            <p>{nearest.dish.area} · {nearest.dish.count} {t.live.ingredientsWord}</p>
            <div className="compass__meter" aria-hidden="true">
              <span style={{ width: nearest.match + "%" }} />
            </div>
            <span className="compass__match">{nearest.match}% {c.matchLabel}</span>
            <div className="compass__actions">
              <button type="button" className="btn btn--primary btn--sm" onClick={() => add(nearest.dish.id)}>
                {onPlate(nearest.dish.id) ? c.addedLabel : c.addLabel}
              </button>
              <Link className="compass__link" to={"/menu/" + nearest.dish.id}>{t.live.seeDish}</Link>
            </div>
          </div>
        )}

        <div className="compass__quick">
          <span className="compass__quick-title">{c.quickTitle}</span>
          <div className="compass__quick-row">
            {c.quickPicks.map((pick) => (
              <button
                key={pick.key}
                type="button"
                className="compass__chip"
                onClick={() => setPos(moods[pick.key])}
              >
                {pick.label}
              </button>
            ))}
          </div>
        </div>

        <p className="compass__hint">{c.hint}</p>

        <div className="compass__plate" ref={plateRef}>
          <div className="compass__plate-head">
            <strong>{c.plateTitle}</strong>
            <span>{c.plateCount(plate.length)}</span>
          </div>
          {plate.length === 0 ? (
            <p className="compass__empty">{c.plateEmpty}</p>
          ) : (
            <ul>
              {plate.map((id) => (
                <li key={id}>
                  <span>{dishes.find((d) => d.id === id)?.name || id}</span>
                  <button type="button" onClick={() => add(id)} aria-label={t.dish.menuCta}>×</button>
                </li>
              ))}
            </ul>
          )}
          <p className="compass__note">{c.plateNote}</p>
          {plate.length > 0 ? (
            <div className="compass__plate-actions">
              <a className="btn btn--primary" href={orderHref} target="_blank" rel="noopener noreferrer">{c.orderCta}</a>
              <button type="button" className="btn btn--ghost" onClick={() => setPlate([])}>{c.clearCta}</button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
