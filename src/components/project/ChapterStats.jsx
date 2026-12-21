import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { useInView } from "../../hooks/useInView";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

/*
 * Research numbers inside a case study chapter, coded instead of an image:
 * real text (translated, readable by search and screen readers) with small
 * drawn visuals. The visuals fill in once, when the block scrolls into view.
 */
const pick = (item, key, locale) => (locale === "de" && item[`${key}De`]) || item[key];

const Visual = ({ item, locale }) => {
  if (item.visual === "dots") {
    return (
      <span className="k-stats__dots">
        {Array.from({ length: item.total }, (_, i) => (
          <i key={i} className={i < item.filled ? "is-on" : undefined} style={{ "--i": i }} />
        ))}
      </span>
    );
  }
  if (item.visual === "glasses") {
    return (
      <svg className="k-stats__glasses" viewBox="0 0 150 60" width="120" height="48">
        <rect x="4" y="10" width="56" height="40" rx="10" pathLength="1" />
        <rect x="90" y="10" width="56" height="40" rx="10" pathLength="1" />
        <path d="M60 24 Q75 14 90 24" pathLength="1" />
      </svg>
    );
  }
  if (item.visual === "bar") {
    return (
      <span className="k-stats__bar">
        <i />
      </span>
    );
  }
  return <span className="k-stats__tag">{pick(item, "tag", locale)}</span>;
};

Visual.propTypes = { item: PropTypes.object.isRequired, locale: PropTypes.string };

const ChapterStats = ({ stats, locale = "en" }) => {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();
  const inView = useInView(ref, { threshold: 0.35 });
  const [armed, setArmed] = useState(false);
  useEffect(() => setArmed(!reduced), [reduced]);

  return (
    <figure
      ref={ref}
      className={`k-stats${armed && !inView ? " k-stats--wait" : ""}`}
      aria-label={pick(stats, "label", locale)}
    >
      {stats.items.map((item, i) => (
        <div className="k-stats__item" key={item.value + i}>
          <span className="k-stats__num">{String(i + 1).padStart(2, "0")}</span>
          <span className="k-stats__visual" aria-hidden="true">
            <Visual item={item} locale={locale} />
          </span>
          <p className="k-stats__value">
            {item.value}
            <small>{item.unit}</small>
            {item.value2 && (
              <>
                {" "}
                {item.value2}
                <small>{item.unit2}</small>
              </>
            )}
          </p>
          <p className="k-stats__text">{pick(item, "text", locale)}</p>
        </div>
      ))}
    </figure>
  );
};

ChapterStats.propTypes = {
  stats: PropTypes.shape({
    label: PropTypes.string,
    labelDe: PropTypes.string,
    items: PropTypes.arrayOf(PropTypes.object).isRequired,
  }).isRequired,
  locale: PropTypes.oneOf(["en", "de"]),
};

export default ChapterStats;
