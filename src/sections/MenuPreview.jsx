import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import DishCard from "../components/DishCard.jsx";
import Words from "../motion/Words.jsx";
import { useLang } from "../hooks/useLang.jsx";
import { hasPlate } from "../content/photos.js";
import "../styles/menu-preview.css";

// أول ست أطباق من المنيو، وأول ما تخلص الأطباق الزرار بيوديك للمنيو كامل.
export default function MenuPreview({ menu, source }) {
  const { t } = useLang();
  const m = t.menu;
  const picks = previewPicks(menu);

  return (
    <section className="preview section" id="menu-preview">
      <div className="container">
        <header className="preview__head">
          <Reveal as="p" className="eyebrow">{m.eyebrow}</Reveal>
          <Words as="h2" className="preview__title" text={m.title} />
          <Reveal as="p" className="preview__note" delay={120}>{m.note}</Reveal>
        </header>

        <div className="preview__grid">
          {picks.map((dish, i) => (
            <Reveal key={dish.id} delay={i * 60} y={34}>
              <DishCard dish={dish} source={source} index={i} />
            </Reveal>
          ))}
        </div>

        <Reveal className="preview__more">
          <Link className="morelink" to="/menu">
            <span>{m.more || t.common.more}</span>
            <i aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

// ستة أطباق من أقسام مختلفة عشان الشبكة تبان منيو مش قسم واحد.
function previewPicks(menu) {
  const order = ["burgers", "pizza", "sandwiches", "sides", "sweets"];
  const picks = [];
  // الأولوية في كل قسم للطبق اللي ليه صورة، وبعدين نكمّل بالكلام.
  order.forEach((key) => {
    const list = menu.filter((d) => d.section === key);
    const withPlate = list.find(hasPlate);
    if (withPlate) picks.push(withPlate);
  });
  order.forEach((key) => {
    menu.filter((d) => d.section === key).forEach((dish) => {
      if (picks.length < 6 && !picks.includes(dish)) picks.push(dish);
    });
  });
  return picks.slice(0, 6);
}
