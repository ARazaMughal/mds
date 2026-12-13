import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "./i18n.jsx";

export function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="arrow-icon"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3.5 10h12m-5-5 5 5-5 5" />
      )}
    </svg>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, t, toggleLanguage } = useLanguage();
  const closeMenu = () => setMenuOpen(false);
  const switchLanguage = () => {
    toggleLanguage();
    closeMenu();
  };
  const languageLabel = language === "en" ? "اردو" : "English";
  const languageAriaLabel = t(
    language === "en" ? "Switch to Urdu" : "Switch to English",
  );

  return (
    <header className="site-header">
      <Link
        className="brand"
        to="/"
        aria-label={t("Miraj Din Sons Engineering Works home")}
        onClick={closeMenu}
      >
        <span className="brand-mark">
          <img src="/images/pic.png" alt="" />
        </span>
        <span className="brand-copy">
          <span className="brand-name">MDS Engineering</span>
          <span className="brand-location">{t("OKARA · PAKISTAN")}</span>
        </span>
      </Link>

      <div className="header-controls">
        <button
          className="language-toggle language-toggle--mobile"
          type="button"
          onClick={switchLanguage}
          aria-label={languageAriaLabel}
        >
          {languageLabel}
        </button>
        <button
          className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={t(menuOpen ? "Close navigation" : "Open navigation")}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </div>

      <nav
        className={`primary-navigation${menuOpen ? " is-open" : ""}`}
        id="primary-navigation"
        aria-label={t("Main navigation")}
      >
        <Link to="/" onClick={closeMenu}>
          {t("Home")}
        </Link>
        <Link to="/products/" onClick={closeMenu}>
          {t("Machinery")}
        </Link>
        <Link to="/#about" onClick={closeMenu}>
          {t("About us")}
        </Link>
        <Link to="/contact/" onClick={closeMenu}>
          {t("Contact")}
        </Link>
        <a className="nav-cta" href="tel:+923347407242" onClick={closeMenu}>
          <span>{t("Talk to our team")}</span>
          <ArrowIcon diagonal />
        </a>
        <button
          className="language-toggle language-toggle--desktop"
          type="button"
          onClick={switchLanguage}
          aria-label={languageAriaLabel}
        >
          {languageLabel}
        </button>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="page-container footer-inner">
        <Link className="brand brand--footer" to="/">
          <span className="brand-mark">
            <img src="/images/pic.png" alt="" />
          </span>
          <span className="brand-copy">
            <span className="brand-name">MDS Engineering</span>
            <span className="brand-location">{t("OKARA · PAKISTAN")}</span>
          </span>
        </Link>
        <span className="footer-note">
          {t("Agricultural machinery, made in Okara.")}
        </span>
        <div className="footer-links">
          <a
            href="https://youtube.com/channel/UCJliiu94Yr2EBKt4ioGNvGQ"
            target="_blank"
            rel="noreferrer"
            aria-label={t("MDS on YouTube")}
          >
            YT
          </a>
          <a
            href="https://www.facebook.com/MirajDinWorkShopOkara/"
            target="_blank"
            rel="noreferrer"
            aria-label={t("MDS on Facebook")}
          >
            FB
          </a>
          <a
            href="https://wa.me/message/FOIHGPOKUSJYM1"
            target="_blank"
            rel="noreferrer"
            aria-label={t("Chat with MDS on WhatsApp")}
          >
            WA
          </a>
        </div>
        <span className="footer-copyright">
          © {new Date().getFullYear()} MDS Engineering Works
        </span>
      </div>
    </footer>
  );
}

export function ContactLink({ kind, label, value, href, external = false }) {
  const icon = {
    phone: (
      <path d="m6.6 3.8 3.1-.7 2 4.7-2 1.4a15 15 0 0 0 5.1 5.1l1.4-2 4.7 2-.7 3.1a2.1 2.1 0 0 1-2.2 1.6A15.4 15.4 0 0 1 4.9 6a2.1 2.1 0 0 1 1.7-2.2Z" />
    ),
    email: (
      <>
        <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
        <path d="m4.5 7 7.5 5.8L19.5 7" />
      </>
    ),
    location: (
      <>
        <path d="M19 10.1c0 5-7 10.4-7 10.4S5 15.1 5 10.1a7 7 0 1 1 14 0Z" />
        <circle cx="12" cy="10" r="2.2" />
      </>
    ),
    chat: (
      <path d="M20 11.4a7.4 7.4 0 0 1-7.8 7.1 8 8 0 0 1-3.4-.8L4 19l1.4-3.7a6.7 6.7 0 0 1-1.6-4.1A7.4 7.4 0 0 1 11.6 4 7.4 7.4 0 0 1 20 11.4Z" />
    ),
  }[kind];

  return (
    <a
      className="contact-card"
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
    >
      <span className="contact-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          {icon}
        </svg>
      </span>
      <span className="contact-card-copy">
        <span className="contact-label">{label}</span>
        <strong>
          {kind === "phone" ? <bdi dir="ltr">{value}</bdi> : value}
        </strong>
      </span>
      <ArrowIcon diagonal />
    </a>
  );
}
