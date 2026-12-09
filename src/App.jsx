import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppFloat from "./components/WhatsAppFloat.jsx";
import DemoNotice from "./components/DemoNotice.jsx";
import Home from "./pages/Home.jsx";
import Menu from "./pages/Menu.jsx";
import DishRoute from "./pages/DishRoute.jsx";
import Story from "./pages/Story.jsx";
import Reviews from "./pages/Reviews.jsx";
import Visit from "./pages/Visit.jsx";
import { useLang } from "./hooks/useLang.jsx";

export default function App() {
  const { dir } = useLang();
  return (
    <div className="app" dir={dir}>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/menu/:slug" element={<DishRoute />} />
          <Route path="/story" element={<Story />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/visit" element={<Visit />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <DemoNotice />
      <WhatsAppFloat />
    </div>
  );
}
