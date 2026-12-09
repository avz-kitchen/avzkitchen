import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import PlantMark from "../brand/PlantMark";
import { getLocalizedPath } from "../../i18n/content";
import { getCopy } from "../../i18n/kitchen";
import "./homeHero.css";

const LINKEDIN_URL = "https://www.linkedin.com/in/avz-kitchen/";

/* Homepage hero: a magazine cover. Huge light "avz", the artichoke,
   heavy "kitchen", one intro line and a table of contents. */
const HomeHero = ({ locale = "en", markRef }) => {
  const t = getCopy(locale).hero;
  const home = getLocalizedPath("/", locale);
  const tocTargets = [`${home}#how`, `${home}#work`, getLocalizedPath("/services", locale), `${home}#contact`];

  return (
    <section className="k-wrap k-cover" aria-labelledby="home-h1">
      <h1 className="k-sr" id="home-h1">
        {t.h1}
      </h1>
      <div className="k-cover__grid">
        <p className="k-cover__w1 k-rise" aria-hidden="true">
          avz
        </p>
        <PlantMark ref={markRef} className="k-cover__mark k-rise" />
        <div className="k-cover__side">
          <p className="k-cover__who">
            <span className="k-cover__name">{t.name}</span>
            <span className="k-cover__role">{t.role}</span>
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
              <Link to={getLocalizedPath("/resume", locale)}>
                {t.cv} <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
          <nav className="k-cover__toc" aria-label={t.toc}>
            {t.tocItems.map((label, i) => (
              <Link key={label} to={tocTargets[i]}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <span>{label}</span>
              </Link>
            ))}
          </nav>
        </div>
        <div className="k-cover__lede">
          <p className="k-mute">{t.lede}</p>
          <Link to={`${home}#contact`} className="k-btn k-btn--fill">
            {t.cta} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <p className="k-cover__w2 k-rise" aria-hidden="true">
          kitchen
        </p>
      </div>
    </section>
  );
};

HomeHero.propTypes = {
  locale: PropTypes.oneOf(["en", "de"]),
  /* the homepage uses this to start the artichoke's trip */
  markRef: PropTypes.shape({ current: PropTypes.any }),
};

export default HomeHero;
