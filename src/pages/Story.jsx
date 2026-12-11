import Reveal from "../components/Reveal.jsx";
import Parallax from "../motion/Parallax.jsx";
import Words from "../motion/Words.jsx";
import { dishPhoto } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import "../styles/inner.css";

export default function Story() {
  const { t } = useLang();
  usePageTitle(`${t.story.eyebrow} — ${t.common.name}`);

  return (
    <div className="inner">
      <header className="innerband">
        <div className="container">
          <p className="eyebrow">{t.story.eyebrow}</p>
          <Words as="h1" className="innerband__title" text={t.story.title} />
          <p className="innerband__line">{t.story.line}</p>
        </div>
      </header>

      <div className="container inner__body">
        <Parallax className="inner__figure" shift={90}>
          <img src={dishPhoto("53014")} alt="" loading="lazy" decoding="async" />
        </Parallax>
        <div className="inner__copy">
          <Reveal as="p">{t.story.line}</Reveal>
          <Reveal as="p" delay={80}>{t.mosaic.line}</Reveal>
        </div>
      </div>
    </div>
  );
}
