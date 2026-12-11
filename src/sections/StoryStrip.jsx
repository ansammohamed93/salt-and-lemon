import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import Parallax from "../motion/Parallax.jsx";
import Words from "../motion/Words.jsx";
import { dishPhoto } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/story-strip.css";

// الحكاية في سطرين، وجنبها صورة بتتحرك بالراحة.
export default function StoryStrip() {
  const { t } = useLang();
  const s = t.story;
  return (
    <section className="storystrip section">
      <div className="container storystrip__inner">
        <div className="storystrip__copy">
          <Reveal as="p" className="eyebrow">{s.eyebrow}</Reveal>
          <Words as="h2" className="storystrip__title" text={s.title} />
          <Reveal as="p" className="storystrip__line" delay={100}>{s.line}</Reveal>
          <Reveal delay={160}>
            <Link className="morelink" to="/story">
              <span>{s.more}</span>
              <i aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
        <Parallax className="storystrip__figure" shift={110}>
          <img src={dishPhoto("53010")} alt="" loading="lazy" decoding="async" />
        </Parallax>
      </div>
    </section>
  );
}
