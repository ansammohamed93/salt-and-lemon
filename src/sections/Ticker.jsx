import Marquee from "../motion/Marquee.jsx";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/ticker.css";

// شريط بيلف على طول، وبيفصل بين الهيرو وأول قسم.
export default function Ticker() {
  const { t } = useLang();
  return (
    <section className="ticker" aria-label={t.common.name}>
      <Marquee items={t.ticker} speed={38} />
    </section>
  );
}
