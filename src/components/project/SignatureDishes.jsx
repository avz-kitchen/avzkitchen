import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import DishCard from "./DishCard";
import { getSignatureDishes } from "../../data/projects";
import { getLocalizedPath } from "../../i18n/content";
import { getCopy } from "../../i18n/kitchen";

/* one line per signature dish, kept short on purpose (AV: less text) */
const LINES = {
  en: {
    naturgut: "Product stories for Shopify and Amazon",
    "partner-tech": "A React platform for checkout hardware",
    "wdr-radio-app": "A radio app everyone can use",
  },
  de: {
    naturgut: "Produktgeschichten für Shopify und Amazon",
    "partner-tech": "Eine React-Plattform für Kassen-Hardware",
    "wdr-radio-app": "Eine Radio-App für alle",
  },
};

const SignatureDishes = ({ locale = "en" }) => {
  const t = getCopy(locale).dishes;
  const tk = getCopy(locale).testKitchen;
  const lines = LINES[locale] || LINES.en;

  return (
    <section className="k-wrap k-sec" id="work" aria-labelledby="work-h">
      <div className="k-head">
        <h2 className="k-title" id="work-h">
          {t.title}
          <span className="k-sr">{t.titleSr}</span>
        </h2>
        <Link to={getLocalizedPath("/work", locale)} className="k-link">
          {t.all} <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="k-cards">
        {getSignatureDishes().map((project) => (
          <DishCard key={project.slug} project={project} locale={locale} line={lines[project.slug]} />
        ))}
      </div>
      <p className="k-tk-teaser">
        <Link to={getLocalizedPath("/test-kitchen", locale)} className="k-link">
          {tk.teaser} <span aria-hidden="true">→</span>
        </Link>
        <span className="k-mute">{tk.teaserNote}</span>
      </p>
    </section>
  );
};

SignatureDishes.propTypes = { locale: PropTypes.oneOf(["en", "de"]) };

export default SignatureDishes;
