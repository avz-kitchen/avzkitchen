import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { getLocalizedPath } from "../../i18n/content";
import { getCopy } from "../../i18n/kitchen";
import "./cookieBanner.css";

/*
 * Small plum card, bottom left. Both choices are equal pills, so saying
 * no is as easy as saying yes. Analytics load only after "Accept".
 */
const CookieBanner = ({ locale = "en", onAccept, onReject }) => {
  const t = getCopy(locale).cookies;
  return (
    <section className="k-cookie k-dark k-page" role="dialog" aria-modal="false" aria-labelledby="cookie-h" aria-describedby="cookie-text">
      <h2 className="k-cookie__title" id="cookie-h">
        {t.title}
      </h2>
      <p className="k-cookie__text k-mute" id="cookie-text">
        {t.text}{" "}
        <Link to={getLocalizedPath("/privacy", locale)}>{t.policy}</Link>
      </p>
      <div className="k-cookie__acts">
        <button type="button" className="k-btn" onClick={onReject}>
          {t.reject}
        </button>
        <button type="button" className="k-btn" onClick={onAccept}>
          {t.accept}
        </button>
      </div>
    </section>
  );
};

CookieBanner.propTypes = {
  locale: PropTypes.oneOf(["en", "de"]),
  onAccept: PropTypes.func.isRequired,
  onReject: PropTypes.func.isRequired,
};

export default CookieBanner;
