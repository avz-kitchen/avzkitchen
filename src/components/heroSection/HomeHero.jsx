import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import Artichoke from "../brand/Artichoke";
import { WordAvz, WordKitchen } from "../brand/HeroWords";
import { getLocalizedPath } from "../../i18n/content";
import { getCopy } from "../../i18n/kitchen";
import { CV_PATH, LINKEDIN_URL } from "../../data/site";
import "./homeHero.css";

/* Homepage hero: a magazine cover. Big "AVZ" and "KITCHEN" in AV's
   wordmark letters, one intro line and a table of contents.
   PREVIEW (pick one before merge): variant "a" keeps the green artichoke
   between the words; "b" drops it and the artichoke on KITCHEN's i is the
   one that lifts off and travels. */
const HomeHero = ({ locale = "en", markRef, variant = "a" }) => {
  const t = getCopy(locale).hero;
  const home = getLocalizedPath("/", locale);

  return (
    <section className="k-wrap k-cover" aria-labelledby="home-h1">
      <h1 className="k-sr" id="home-h1">
        {t.h1}
      </h1>
      <div className="k-cover__grid">
        <p className="k-cover__w1 k-rise" aria-hidden="true">
          <WordAvz />
        </p>
        {variant === "a" && <Artichoke ref={markRef} className="k-cover__mark k-rise" />}
        <div className="k-cover__side">
          <p className="k-cover__who">
            <span className="k-cover__name">{t.name}</span>
            <span className="k-cover__role">
              {t.role}
              {t.roleSub && <span className="k-cover__sub"> · {t.roleSub}</span>}
            </span>
          </p>
          <p className="k-cover__intro">
            {t.intro} <span className="k-mute">{t.introMute}</span>
          </p>
          <div className="k-cover__meta">
            <ul aria-label={t.metaLabel}>
              {t.meta.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="k-cover__links">
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                {t.linkedin} <span aria-hidden="true">↗</span>
                <span className="k-sr"> {t.newTab}</span>
              </a>
              <Link to={getLocalizedPath(CV_PATH, locale)}>
                {t.cv} <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </div>
        <div className="k-cover__lede">
          <p className="k-mute">{t.lede}</p>
          <div className="k-cover__acts">
            <Link to={`${home}#contact`} className="k-btn k-btn--fill">
              {t.cta} <span aria-hidden="true">→</span>
            </Link>
            <Link to={`${home}#work`} className="k-link">
              {t.seeWork} <span aria-hidden="true">↓</span>
            </Link>
          </div>
        </div>
        <p className="k-cover__w2 k-rise" aria-hidden="true">
          <WordKitchen split={variant === "b"} ref={variant === "b" ? markRef : undefined} />
        </p>
      </div>
    </section>
  );
};

HomeHero.propTypes = {
  locale: PropTypes.oneOf(["en", "de"]),
  /* the homepage uses this to start the artichoke's trip */
  markRef: PropTypes.shape({ current: PropTypes.any }),
  variant: PropTypes.oneOf(["a", "b"]),
};

export default HomeHero;
