import Parallax from "../motion/Parallax.jsx";
import Reveal from "../components/Reveal.jsx";
import { dishPhoto } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/mosaic.css";

// شبكة صور بسرعات مختلفة: كل صورة بتتحرك لوحدها مع النزول.
const ROWS = [
  [
    { id: "53257", shift: 130, ratio: "wide" },
    { id: "53016", shift: 60, ratio: "tall" },
  ],
  [
    { id: "53548", shift: 90, ratio: "square" },
    { id: "53217", shift: 150, ratio: "wide" },
  ],
];

export default function Mosaic() {
  const { t } = useLang();
  return (
    <section className="mosaic section" aria-label={t.mosaic.line}>
      <div className="container mosaic__inner">
        <Reveal as="p" className="mosaic__line">{t.mosaic.line}</Reveal>
        {ROWS.map((row, r) => (
          <div className={`mosaic__row mosaic__row--${r}`} key={r}>
            {row.map((plate) => (
              <Parallax key={plate.id} className={`mosaic__cell mosaic__cell--${plate.ratio}`} shift={plate.shift}>
                <img src={dishPhoto(plate.id)} alt="" loading="lazy" decoding="async" />
              </Parallax>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
