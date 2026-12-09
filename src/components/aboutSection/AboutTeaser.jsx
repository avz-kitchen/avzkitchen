import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import ArtichokeMark from "../brand/ArtichokeMark";
import { getLocalizedPath } from "../../i18n/content";
import { getCopy } from "../../i18n/kitchen";
import "./aboutTeaser.css";

/* Homepage "about": portrait, two lines and one client quote. */
const AboutTeaser = ({ locale = "en" }) => {
  const t = getCopy(locale).about;

  return (
    <section className="k-wrap k-sec" id="about" aria-labelledby="about-h">
      <div className="k-about">
        <div className="k-about__portrait">
          <img src="/optimized/about/avz-profile.webp" alt={t.portraitAlt} width="516" height="516" loading="lazy" decoding="async" />
        </div>
        <div>
          <h2 className="k-title" id="about-h">
            <ArtichokeMark className="k-hmark" />
            {t.title[0]}
            <br />
            {t.title[1]}
          </h2>
          <p className="k-lead k-mute k-about__text">{t.text}</p>
          <Link className="k-link" to={getLocalizedPath("/bio", locale)}>
            {t.more} <span aria-hidden="true">→</span>
          </Link>
          <blockquote className="k-about__quote">
            <p>{t.quote}</p>
            <footer className="k-mute">{t.quoteBy}</footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
};

AboutTeaser.propTypes = { locale: PropTypes.oneOf(["en", "de"]) };

export default AboutTeaser;
