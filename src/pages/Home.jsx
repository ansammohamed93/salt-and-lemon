import Hero from "../sections/Hero.jsx";
import Ticker from "../sections/Ticker.jsx";
import MenuPreview from "../sections/MenuPreview.jsx";
import Signature from "../sections/Signature.jsx";
import Rail from "../sections/Rail.jsx";
import Oven from "../sections/Oven.jsx";
import Mosaic from "../sections/Mosaic.jsx";
import StoryStrip from "../sections/StoryStrip.jsx";
import Reviews from "../sections/Reviews.jsx";
import VisitStrip from "../sections/VisitStrip.jsx";
import OrderCta from "../sections/OrderCta.jsx";
import { useMenu } from "../hooks/useMenu.js";

export default function Home() {
  const { menu, source } = useMenu();
  const signature = menu.find((d) => d.id === "53099") || menu.find((d) => d.section === "burgers");

  return (
    <>
      <Hero />
      <Ticker />
      <MenuPreview menu={menu} source={source} />
      <Signature dish={signature} source={source} />
      <Rail menu={menu} />
      <Oven />
      <Mosaic />
      <StoryStrip />
      <Reviews />
      <VisitStrip />
      <OrderCta />
    </>
  );
}
