import { useState } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { experiments } from "../../data/testKitchen";
import { getLocalizedPath } from "../../i18n/content";
import { getCopy } from "../../i18n/kitchen";
import "./testKitchenTeaser.css";

/* the featured experiment first, then the rest */
const LIST = [...experiments].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));

/* Homepage test kitchen: an index of big names, the chosen one shown as a poster. */
const TestKitchenTeaser = ({ locale = "en" }) => {
  const t = getCopy(locale).testKitchen;
  const [cur, setCur] = useState(0);
  const dish = LIST[cur];
  const page = getLocalizedPath("/test-kitchen", locale);

  return (
    <section className="k-tkt" id="test-kitchen" aria-labelledby="tkt-h">
      <div className="k-wrap k-sec">
        <div className="k-head">
          <div>
            <h2 className="k-title" id="tkt-h">
              {t.title.join(" ")}
            </h2>
            <p className="k-mute">{t.teaserNote}</p>
          </div>
          <Link to={page} className="k-link">
            {t.all} <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="k-tkt__grid">
          <ul className="k-tkt__index">
            {LIST.map((item, i) => (
              <li key={item.slug}>
                <button
                  type="button"
                  aria-current={i === cur}
                  onClick={() => setCur(i)}
                  onMouseEnter={() => setCur(i)}
                  onFocus={() => setCur(i)}
                >
                  <b>{item.name}</b>
                  <span>{item.issue}</span>
                </button>
              </li>
            ))}
          </ul>

          <article className="k-tkt__poster" aria-live="polite">
            <img
              key={dish.slug}
              src={dish.imageSmall}
              srcSet={`${dish.imageSmall} 640w, ${dish.image} 1280w`}
              sizes="(max-width: 860px) 100vw, 45vw"
              width="1280"
              height="800"
              alt={dish.imageAlt}
              loading="lazy"
              decoding="async"
            />
            <h3>{dish.name}</h3>
            <p>{dish.recipe.craving}</p>
            <p className="k-mute">{dish.recipe.method}</p>
            <ul className="k-tkt__tags" aria-label={t.steps.pantry}>
              {dish.pantry.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {dish.url && (
              <a className="k-link" href={dish.url} target="_blank" rel="noopener noreferrer">
                {t.open} <span aria-hidden="true">↗</span>
              </a>
            )}
          </article>
        </div>
      </div>
    </section>
  );
};

TestKitchenTeaser.propTypes = { locale: PropTypes.oneOf(["en", "de"]) };

export default TestKitchenTeaser;
