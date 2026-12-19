import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import ExperimentIndex from "./ExperimentIndex";
import { getLocalizedPath } from "../../i18n/content";
import { getCopy } from "../../i18n/kitchen";
import "./testKitchenTeaser.css";

/* Homepage test kitchen: title, link to the page, the experiment index. */
const TestKitchenTeaser = ({ locale = "en" }) => {
  const t = getCopy(locale).testKitchen;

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
          <Link to={getLocalizedPath("/test-kitchen", locale)} className="k-link">
            {t.all} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ExperimentIndex locale={locale} />
      </div>
    </section>
  );
};

TestKitchenTeaser.propTypes = { locale: PropTypes.oneOf(["en", "de"]) };

export default TestKitchenTeaser;
