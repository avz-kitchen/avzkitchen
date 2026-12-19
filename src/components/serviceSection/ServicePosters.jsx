import { useState } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { getLandingPage } from "../../data/landingPages";
import { getLocalizedPath } from "../../i18n/content";
import { getCopy } from "../../i18n/kitchen";
import "./servicePosters.css";

/*
 * Posters on the wall (AV, Dec 19): three posters, open the one you want.
 * Two lead to the niche landing pages, the third to the audit below.
 * Copy comes from landingPages.js and kitchen.js, nothing new is written here.
 */
const ServicePosters = ({ locale = "en", auditId }) => {
  const t = getCopy(locale).services;
  const p = t.posters;
  const [open, setOpen] = useState(0);

  const posters = ["shopify-for-organic-brands", "whatsapp-pre-orders"].map((slug) => {
    const page = getLandingPage(slug, locale);
    return {
      key: slug,
      label: page.eyebrow,
      word: page.word,
      head: page.headline,
      line: page.heroMeta[1],
      go: { to: getLocalizedPath(`/services/${slug}`, locale), text: `${p.open}: ${page.eyebrow}` },
    };
  });
  /* "Küchentisch-" + "UX-Audit" joins without a space */
  const auditName = t.title.reduce((all, part) => (all.endsWith("-") ? all + part : `${all} ${part}`));
  posters.push({
    key: "audit",
    label: auditName,
    word: "audit",
    head: [auditName],
    line: t.note,
    go: { href: `#${auditId}`, text: p.audit },
  });

  return (
    <section className="k-wrap k-sec k-sp" aria-labelledby="sp-h">
      <h2 className="k-title" id="sp-h">
        {p.title}
      </h2>
      <ul className="k-sp__wall" aria-label={p.label}>
        {posters.map((poster, i) => {
          const isOpen = i === open;
          return (
            <li key={poster.key} className={`k-sp__poster k-sp__poster--${i + 1}${isOpen ? " is-open" : ""}`}>
              <button
                type="button"
                className="k-sp__tab"
                aria-expanded={isOpen}
                aria-controls={`sp-body-${i}`}
                onClick={() => setOpen(i)}
              >
                <span className="k-sp__n">{String(i + 1).padStart(2, "0")}</span>
                <span className="k-sp__label">{poster.label}</span>
              </button>
              <div className="k-sp__body" id={`sp-body-${i}`} hidden={!isOpen}>
                <p className="k-sp__word" aria-hidden="true">
                  {poster.word}
                </p>
                <h3 className="k-sp__head">
                  {poster.head.map((line) => (
                    <span key={line}>{line} </span>
                  ))}
                </h3>
                <p className="k-sp__line">{poster.line}</p>
                {poster.go.to ? (
                  <Link to={poster.go.to} className="k-sp__go">
                    {poster.go.text} <span aria-hidden="true">→</span>
                  </Link>
                ) : (
                  <a href={poster.go.href} className="k-sp__go">
                    {poster.go.text} <span aria-hidden="true">↓</span>
                  </a>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

ServicePosters.propTypes = {
  locale: PropTypes.oneOf(["en", "de"]),
  auditId: PropTypes.string.isRequired,
};

export default ServicePosters;
