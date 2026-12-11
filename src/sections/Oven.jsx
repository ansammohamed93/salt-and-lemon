import { useRef } from "react";
import { useViewVar } from "../hooks/useScrollMotion.js";
import { photo } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/oven.css";

// الفرن: صورة كاملة العرض، الكاميرا بتقرب مع السكرول والكلام بيمشي جنبها.
export default function Oven() {
  const ref = useRef(null);
  useViewVar(ref);
  const { t } = useLang();

  return (
    <section className="oven" ref={ref} aria-label={t.oven.line}>
      <figure className="oven__figure">
        <img src={photo("img/hero/53140.jpg")} alt="" loading="lazy" decoding="async" />
      </figure>
      <div className="oven__copy">
        <p className="oven__line">{t.oven.line}</p>
        <p className="oven__sub">{t.oven.sub}</p>
      </div>
    </section>
  );
}
