import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { getLocalizedPath } from "../../i18n/content";
import { getCopy } from "../../i18n/kitchen";
import "./whatIDo.css";

/*
 * "What I do": the four service blocks from the brief (Shops, Design,
 * Build, Grow), as plain text links so the offer is clear at first
 * glance and readable for search engines. Copy lives in kitchen.js.
 * onPage: true on /services, where the links jump within the page.
 */
const WhatIDo = ({ locale = "en", onPage = false, className = "" }) => {
  const t = getCopy(locale).whatIDo;
  const href = (item) => {
    if (item.page) return { to: getLocalizedPath(item.page, locale) };
    return onPage ? { href: `#${item.anchor}` } : { to: `${getLocalizedPath("/services", locale)}#${item.anchor}` };
  };

  return (
    <nav className={`k-wid ${className}`.trim()} aria-label={t.label}>
      <p className="k-wid__label">{t.label}</p>
      <ul>
        {t.items.map((item) => {
          const target = href(item);
          const inner = (
            <>
              <span className="k-wid__name">{item.name}</span>
              <span className="k-wid__line">{item.line}</span>
              <span className="k-wid__go" aria-hidden="true">→</span>
            </>
          );
          return (
            <li key={item.name}>
              {target.to ? (
                <Link to={target.to}>{inner}</Link>
              ) : (
                <a href={target.href}>{inner}</a>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

WhatIDo.propTypes = {
  locale: PropTypes.oneOf(["en", "de"]),
  onPage: PropTypes.bool,
  className: PropTypes.string,
};

export default WhatIDo;
