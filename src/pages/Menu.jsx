import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import DrawLine from "../components/DrawLine.jsx";
import { useLang } from "../hooks/useLang.jsx";
import LiveMenu from "../components/LiveMenu.jsx";
import "../styles/menu.css";

export default function Menu() {
  const { t } = useLang();
  const m = t.menu;

  return (
    <section className="page">
      <div className="container">
        <Reveal className="page__head">
          <span className="eyebrow">{m.eyebrow}</span>
          <h1>{m.title}</h1>
          <p>{m.note}</p>
          <DrawLine className="section__rule" />
        </Reveal>

        <LiveMenu />

        <Reveal className="menufoot">
          <p>{m.allergy}</p>
          <span>{m.ovenNote}</span>
        </Reveal>
      </div>
    </section>
  );
}
