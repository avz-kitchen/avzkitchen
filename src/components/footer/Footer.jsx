import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { getLocalizedPath } from "../../i18n/content";
import { getCopy, fill } from "../../i18n/kitchen";
import { openCookieSettings } from "../cookie/cookieSettings";
import { EMAIL, LINKEDIN_URL, GITHUB_URL, CV_PATH } from "../../data/site";
import ArtichokeMark from "../brand/ArtichokeMark";
import "./footer.css";

const SOCIAL = [
  { label: "LinkedIn", href: LINKEDIN_URL },
  { label: "GitHub", href: GITHUB_URL },
  { label: "Instagram", href: "https://www.instagram.com/avzkitchen/" },
];

/* Five artichokes tumble through the giant wordmark: some behind the
   letters, some in front. Position and size live in footer.css
   (k-footer__chok--1 … --5); motion is transform-only and stops for
   prefers-reduced-motion. */
const CHOKES = [1, 2, 3, 4, 5];

const Footer = ({ locale = "en" }) => {
  const t = getCopy(locale).footer;
  const nav = getCopy(locale).nav;
  const year = new Date().getFullYear();
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const path = (p) => getLocalizedPath(p, locale);
  const sitemap = [
    { label: nav.dishes, to: "/work" },
    { label: nav.testKitchen, to: "/test-kitchen" },
    { label: nav.services, to: "/services" },
    { label: nav.about, to: "/about" },
    { label: t.cv, to: CV_PATH },
  ];

  return (
    <footer className="k-footer">
      <nav className="k-footer__nav" aria-label={t.navLabel}>
        {sitemap.map((item) => (
          <Link key={item.to} to={path(item.to)}>
            {item.label}
          </Link>
        ))}
        {SOCIAL.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {item.label}
            <span aria-hidden="true"> ↗</span>
            <span className="k-sr"> {t.newTab}</span>
          </a>
        ))}
      </nav>

      <p className="k-footer__wordmark" aria-hidden="true">
        avz kitchen
      </p>

      {CHOKES.map((n) => (
        <div key={n} className={`k-footer__chok k-footer__chok--${n}`}>
          <ArtichokeMark />
        </div>
      ))}

      <div className="k-footer__call">
        <h2 className="k-footer__title">
          <Link to={path("/contact")}>{t.title}</Link>
        </h2>
        <p className="k-footer__email">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <button type="button" onClick={copyEmail}>
            {copied ? t.copied : t.copy}
          </button>
          <span className="k-sr" role="status">
            {copied ? t.copiedStatus : ""}
          </span>
        </p>
        <p className="k-footer__where">{t.where}</p>
      </div>

      <p className="k-footer__role" aria-hidden="true">
        {t.role}
      </p>

      <div className="k-footer__legal">
        <span>{fill(t.rights, { year })}</span>
        <nav aria-label={t.legal}>
          <Link to={path("/impressum")}>{t.impressum}</Link>
          <Link to={path("/privacy")}>{t.privacy}</Link>
          <button type="button" onClick={openCookieSettings}>
            {t.cookies}
          </button>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0 });
            }}
          >
            {t.top} <span aria-hidden="true">↑</span>
          </a>
        </nav>
      </div>
    </footer>
  );
};

Footer.propTypes = { locale: PropTypes.oneOf(["en", "de"]) };

export default Footer;
