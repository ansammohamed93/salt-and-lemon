import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import PageHead from "../components/PageHead.jsx";
import LiveMenu from "../components/LiveMenu.jsx";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/menu.css";

export default function Menu() {
  const { t } = useLang();
  const m = t.menu;

  return (
    <>
      <PageHead eyebrow={m.eyebrow} title={m.title} text={m.note} />
      <section className="page">
        <div className="container">
          <LiveMenu />

          <Reveal className="menufoot">
            <p>{m.allergy}</p>
            <span>{m.ovenNote}</span>
          </Reveal>
        </div>
      </section>
    </>
  );
}
