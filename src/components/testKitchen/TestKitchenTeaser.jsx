import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { getFeaturedExperiment } from "../../data/testKitchen";
import { getLocalizedPath } from "../../i18n/content";
import { getCopy } from "../../i18n/kitchen";
import "./testKitchenTeaser.css";

/* Homepage: a short look into the test kitchen, the featured experiment only. */
const TestKitchenTeaser = ({ locale = "en" }) => {
  const t = getCopy(locale).testKitchen;
  const dish = getFeaturedExperiment();
  const page = getLocalizedPath("/test-kitchen", locale);

  return (
    <section className="k-wrap k-sec k-tkt" id="test-kitchen" aria-labelledby="tkt-h">
      <div className="k-head">
        <h2 className="k-title" id="tkt-h">
          {t.title[0]} <strong>{t.title[1]}</strong>
        </h2>
        <Link to={page} className="k-link">
          {t.all} <span aria-hidden="true">→</span>
        </Link>
      </div>
      <article className="k-tkt__card">
        <a className="k-tkt__img" href={dish.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
          <img
            src={dish.imageSmall}
            srcSet={`${dish.imageSmall} 640w, ${dish.image} 1280w`}
            sizes="(max-width: 860px) 100vw, 50vw"
            width="1280"
            height="800"
            alt=""
            loading="lazy"
            decoding="async"
          />
        </a>
        <div className="k-tkt__text">
          <p className="k-lab k-accent">{t.featured}</p>
          <h3>
            {dish.name}
            <span className="k-mute"> {dish.issue}</span>
          </h3>
          <p className="k-mute">{t.teaserNote}</p>
          <div className="k-tkt__acts">
            <Link to={page} className="k-link">
              {t.readRecipe} <span aria-hidden="true">→</span>
            </Link>
            {dish.url && (
              <a className="k-link" href={dish.url} target="_blank" rel="noopener noreferrer">
                {t.visit} <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      </article>
    </section>
  );
};

TestKitchenTeaser.propTypes = { locale: PropTypes.oneOf(["en", "de"]) };

export default TestKitchenTeaser;
