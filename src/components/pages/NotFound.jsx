import PropTypes from "prop-types";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import PageHero from "../layout/PageHero";
import { getLocalizedPath } from "../../i18n/content";

const COPY = {
  en: {
    title: "Page not found | AVZ kitchen",
    lead: "not on the",
    subject: "menu",
    intro: "This page doesn't exist, or it has moved.",
    home: "Back to the homepage",
    work: "See work",
  },
  de: {
    title: "Seite nicht gefunden | AVZ kitchen",
    lead: "nicht auf der",
    subject: "karte",
    intro: "Diese Seite gibt es nicht, oder sie ist umgezogen.",
    home: "Zur Startseite",
    work: "Arbeiten ansehen",
  },
};

/* Catch-all route. The SPA can't send a 404 status itself, so it tells
   search engines not to index the page instead. */
const NotFound = ({ locale = "en" }) => {
  const t = COPY[locale] || COPY.en;
  return (
    <>
      <Helmet>
        <title>{t.title}</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <PageHero id="nf" lead={t.lead} subject={t.subject} intro={t.intro}>
        <div className="k-hero__acts">
          <Link className="k-btn k-btn--fill" to={getLocalizedPath("/", locale)}>
            {t.home}
          </Link>
          <Link className="k-link" to={getLocalizedPath("/work", locale)}>
            {t.work} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </PageHero>
    </>
  );
};

NotFound.propTypes = { locale: PropTypes.oneOf(["en", "de"]) };

export default NotFound;
