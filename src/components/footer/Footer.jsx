import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { getLocalizedPath } from "../../i18n/content";
import { getCopy, fill } from "../../i18n/kitchen";
import { openCookieSettings } from "../cookie/cookieSettings";
import "./footer.css";

const SOCIAL = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/avz-kitchen/" },
  { label: "GitHub", href: "https://github.com/avz-kitchen" },
  { label: "Instagram", href: "https://www.instagram.com/avzkitchen/" },
];

/* One quiet line on plum. Every redesigned page ends in a plum section,
   so the footer reads as part of it. */
const Footer = ({ locale = "en" }) => {
  const t = getCopy(locale).footer;
  const year = new Date().getFullYear();

  return (
    <footer className="k-footer k-dark k-page">
      <div className="k-wrap k-footer__bar">
        <span>{fill(t.rights, { year })}</span>
        <nav aria-label={t.legal}>
          {SOCIAL.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.label}
              <span className="k-sr"> (opens in a new tab)</span>
            </a>
          ))}
          <Link to={getLocalizedPath("/impressum", locale)}>{t.impressum}</Link>
          <Link to={getLocalizedPath("/privacy", locale)}>{t.privacy}</Link>
          <button
            type="button"
            className="k-footer__cookies"
            onClick={openCookieSettings}
          >
            {t.cookies}
          </button>
        </nav>
      </div>
    </footer>
  );
};

Footer.propTypes = { locale: PropTypes.oneOf(["en", "de"]) };

export default Footer;
