import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { getLocalizedPath } from "../../i18n/content";
import { getCopy, fill } from "../../i18n/kitchen";
import { openCookieSettings } from "../cookie/cookieSettings";
import { EMAIL, LINKEDIN_URL, GITHUB_URL, CV_PATH } from "../../data/site";
import { CV_FILES } from "../../data/cv";
import ArtichokeMark from "../brand/ArtichokeMark";
import "./footer.css";

const SOCIAL = [
  { label: "LinkedIn", href: LINKEDIN_URL },
  { label: "GitHub", href: GITHUB_URL },
  { label: "Instagram", href: "https://www.instagram.com/avzkitchen/" },
];

/* "After dark": plum footer with a big light "Let's cook!", mono labels,
   sitemap and social columns, and a giant light wordmark with the
   artichoke standing between "avz" and "kitchen". */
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
    <footer className="k-footer k-dark">
      <div className="k-footer__top">
        <div className="k-footer__call">
          <h2 className="k-footer__title">{t.title}</h2>
          <Link className="k-footer__cta" to={path("/contact")}>
            {t.cta} <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="k-footer__cols">
          <nav aria-label={t.sitemap}>
            <span className="k-footer__label">{t.sitemap}</span>
            {sitemap.map((item) => (
              <Link key={item.to} to={path(item.to)}>
                {item.label}
              </Link>
            ))}
          </nav>
          <nav aria-label={t.elsewhere}>
            <span className="k-footer__label">{t.elsewhere}</span>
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
        </div>
      </div>

      <div className="k-footer__info">
        <div>
          <span className="k-footer__label">{t.newProject}</span>
          <p>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <button
              type="button"
              className="k-footer__copy"
              onClick={copyEmail}
            >
              {copied ? t.copied : t.copy}
            </button>
            <span className="k-sr" role="status">
              {copied ? t.copiedStatus : ""}
            </span>
          </p>
        </div>
        <div>
          <span className="k-footer__label">{t.hiring}</span>
          <p>
            <a href={CV_FILES.career} download>
              {t.cvDownload} <span aria-hidden="true">↓</span>
            </a>
          </p>
        </div>
        <div>
          <span className="k-footer__label">{t.basedIn}</span>
          <p>{t.where}</p>
        </div>
      </div>

      <p className="k-footer__wordmark" aria-hidden="true">
        avz
        <ArtichokeMark className="k-footer__chok" />
        kitchen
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
