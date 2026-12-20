import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { languages } from "../content";
import { useLanguage } from "../language";
import { bookingCopy as b } from "../bookingCopy";
import { whatsappLink } from "../contact";
import ApiLoader from "./ApiLoader";
import { applyPageSEO } from "../seo";

const purohitLogin = ["পুরোহিত লগইন", "पुरोहित लॉगिन", "Purohit login"];
const admin = ["অ্যাডমিন ড্যাশবোর্ড", "एडमिन डैशबोर्ड", "Admin Dashboard"];

export default function Layout({ children }) {
  const { language, setLanguage, t } = useLanguage();
  const { pathname } = useLocation();
  const contact = whatsappLink(t("greeting"));
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => { applyPageSEO(pathname, language); }, [pathname, language]);

  return (
    <>
      <a className="skip-link" href="#content">{t("skip")}</a>
      <header className="site-header">
        <div className="shell header-inner">
          <Link to="/" className="brand"><span aria-hidden="true">✺</span>{t("brand")}</Link>
          <button className="menu-toggle" type="button" aria-label={t(navOpen ? ["মেনু বন্ধ করুন", "मेन्यू बंद करें", "Close menu"] : ["মেনু খুলুন", "मेन्यू खोलें", "Open menu"])} aria-expanded={navOpen} aria-controls="primary-navigation" onClick={() => setNavOpen((open) => !open)}><span /><span /></button>
          <nav id="primary-navigation" className={`navigation ${navOpen ? "is-open" : ""}`}>
              <NavLink to="/" end onClick={() => setNavOpen(false)}>{t("home")}</NavLink>
              <NavLink to="/rituals" onClick={() => setNavOpen(false)}>{t("rituals")}</NavLink>
              <NavLink to="/purohits" onClick={() => setNavOpen(false)}>{t("purohits")}</NavLink>
              <NavLink to="/track" onClick={() => setNavOpen(false)}>{t(b.track)}</NavLink>
              <NavLink to="/account" onClick={() => setNavOpen(false)}>{t(b.account)}</NavLink>
          </nav>
          <div className="header-actions">
            <select className="language" aria-label={t("language")} value={language} onChange={(event) => setLanguage(event.target.value)}>
              {Object.entries(languages).map(([id, label]) => <option key={id} lang={id} value={id}>{label}</option>)}
            </select>
            <NavLink className="staff-link" to="/admin">{t(admin)} <span aria-hidden="true">↗</span></NavLink>
          </div>
        </div>
      </header>
      <ApiLoader />
      <main id="content" tabIndex={-1} className="shell main-content">{children}</main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <div><strong>{t("brand")}</strong><p>{t("coverage")}</p></div>
          <Link to="/track">{t(b.track)} →</Link>
          <Link to="/about">{t(["আমাদের সম্পর্কে", "हमारे बारे में", "About"])} →</Link>
          <Link to="/purohit-portal">{t(purohitLogin)} ↗</Link>
          <Link to="/admin">{t(admin)} ↗</Link>
          {contact && <a href={contact} target="_blank" rel="noreferrer">{t("chat")} ↗</a>}
          <small className="footer-copyright">© {new Date().getFullYear()} {t("brand")}. {t(["সর্বস্বত্ব সংরক্ষিত।", "सर्वाधिकार सुरक्षित।", "All rights reserved."])}</small>
        </div>
      </footer>
    </>
  );
}
