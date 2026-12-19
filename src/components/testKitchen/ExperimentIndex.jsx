import { useState } from "react";
import PropTypes from "prop-types";
import { experiments } from "../../data/testKitchen";
import { getCopy } from "../../i18n/kitchen";
import "./experimentIndex.css";

/* the featured experiment first, then the rest */
const LIST = [...experiments].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));

/* Test kitchen: an index of big names, the chosen one shown as a poster.
   The same block on the homepage and on /test-kitchen. */
const ExperimentIndex = ({ locale = "en", headingLevel = 3 }) => {
  const t = getCopy(locale).testKitchen;
  const [cur, setCur] = useState(0);
  const dish = LIST[cur];
  const Heading = `h${headingLevel}`;

  return (
    <div className="k-xi">
      <ul className="k-xi__index">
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

      <article className="k-xi__poster" aria-live="polite">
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
        <Heading>{dish.name}</Heading>
        <p>{dish.recipe.craving}</p>
        <p className="k-mute">{dish.recipe.method}</p>
        <ul className="k-xi__tags" aria-label={t.steps.pantry}>
          {dish.pantry.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {dish.url && dish.status === "live" ? (
          <a className="k-link" href={dish.url} target="_blank" rel="noopener noreferrer">
            {t.open} <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <p className="k-mute">{t.simmering}</p>
        )}
      </article>
    </div>
  );
};

ExperimentIndex.propTypes = {
  locale: PropTypes.oneOf(["en", "de"]),
  headingLevel: PropTypes.oneOf([2, 3]),
};

export default ExperimentIndex;
