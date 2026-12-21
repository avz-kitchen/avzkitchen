import PropTypes from "prop-types";

/*
 * End of a case study: what changed (KPIs) and what users say (real reviews).
 * Text comes from data.json "outcome"; German fields end in "De".
 */
const pick = (item, key, locale) => (locale === "de" && item[`${key}De`]) || item[key];

const DishOutcome = ({ outcome, locale = "en", labels }) => (
  <section className="k-wrap k-outcome" aria-labelledby="dish-outcome-h">
    <h2 className={outcome.kpis?.length ? "k-lab k-accent" : "k-sr"} id="dish-outcome-h">
      {outcome.kpis?.length ? labels.outcome : labels.reviews}
    </h2>
    {outcome.kpis?.length > 0 && (
      <ul className="k-outcome__kpis">
        {outcome.kpis.map((kpi) => (
          <li key={kpi.value}>
            <span className="k-outcome__value">{pick(kpi, "value", locale)}</span>
            <span className="k-outcome__label">{pick(kpi, "label", locale)}</span>
          </li>
        ))}
      </ul>
    )}
    {outcome.reviews?.length > 0 && (
      <div className="k-outcome__reviews">
        <h3 className="k-lab">{labels.reviews}</h3>
        {outcome.reviews.map((review) => {
          const translated = locale !== "de" && review.textEn;
          return (
            <figure key={review.author + review.date}>
              <blockquote lang={translated ? "en" : "de"}>
                <p>{translated ? review.textEn : review.text}</p>
              </blockquote>
              <figcaption className="k-mute">
                {review.author} · {review.source} · {review.date}
                {translated && ` · ${labels.translated}`}
              </figcaption>
            </figure>
          );
        })}
      </div>
    )}
  </section>
);

DishOutcome.propTypes = {
  outcome: PropTypes.shape({
    kpis: PropTypes.arrayOf(PropTypes.object),
    reviews: PropTypes.arrayOf(PropTypes.object),
  }).isRequired,
  locale: PropTypes.oneOf(["en", "de"]),
  labels: PropTypes.shape({
    outcome: PropTypes.string,
    reviews: PropTypes.string,
    translated: PropTypes.string,
  }).isRequired,
};

export default DishOutcome;
