import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { site } from "../content/site.js";
import Contacts from "./Contacts.jsx";
import "../styles/footer.css";

export default function Footer() {
  const { t, isAr } = useLang();
  const f = t.footer;
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__col">
            <span className="footer__brand">{isAr ? t.common.name : t.common.nameEn}</span>
            <p>{f.blurb}</p>
          </div>

          <div className="footer__col">
            <h3>{f.linksTitle}</h3>
            <ul>
              <li><Link to="/menu">{t.nav.menu}</Link></li>
              <li><Link to="/story">{t.nav.story}</Link></li>
              <li><Link to="/reviews">{t.nav.reviews}</Link></li>
              <li><Link to="/visit">{t.nav.visit}</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h3>{f.contactTitle}</h3>
            <ul>
              <li><span>{isAr ? site.address : site.addressEn}</span></li>
              <li><Contacts labels={{ whatsapp: t.common.whatsapp, call: t.common.call, email: t.common.email, map: t.common.map }} /></li>
            </ul>
          </div>

          <div className="footer__col">
            <h3>{f.hoursTitle}</h3>
            <ul>
              {t.visit.hours.map((h) => (
                <li key={h.days}>
                  <span>{h.days}</span>
                  <strong dir="auto">{h.time}</strong>
                </li>
              ))}
              <li><span>{t.visit.kitchenNote}</span></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {year} {isAr ? t.common.name : t.common.nameEn}. {f.rights}</span>
          <span>{f.credit.replace("{name}", site.credit)}</span>
        </div>
      </div>
    </footer>
  );
}
