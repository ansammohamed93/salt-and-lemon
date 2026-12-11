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
        <div className="footer__top">
          <Link to="/" className="footer__brand">{t.common.name}</Link>
          <p className="footer__blurb">{f.blurb}</p>
        </div>

        <div className="footer__grid">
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
              <li><span>{isAr ? site.addressAr : site.addressEn}</span></li>
              <li><a href={site.phoneHref} dir="ltr">{site.phone}</a></li>
              <li><Contacts /></li>
            </ul>
          </div>

          <div className="footer__col">
            <h3>{f.hoursTitle}</h3>
            <ul>
              {(isAr ? site.hoursAr : site.hoursEn).map((line) => (
                <li key={line}><span>{line}</span></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {year} {t.common.name}. {f.rights}</span>
        </div>
      </div>
    </footer>
  );
}
