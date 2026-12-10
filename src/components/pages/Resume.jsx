import { useState } from "react";
import PropTypes from "prop-types";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import PageHero from "../layout/PageHero";
import { getLocalizedPath } from "../../i18n/content";
import { getLegal } from "../../i18n/legal";
import "./legal.css";

const NOTION_CV = "https://avzkitchen.notion.site/ebd/1ecee543e98380518252e8baac8a7d6e";

/* CV hosted on Notion. The embed only loads after a click, because it
   sends the visitor's IP address to Notion (two-click solution). */
const Resume = ({ locale = "en" }) => {
  const t = getLegal(locale).cv;
  const [show, setShow] = useState(false);

  return (
    <>
      <Helmet>
        <title>{t.seoTitle}</title>
        <meta name="description" content={t.seoDescription} />
        <link rel="canonical" href={`https://avzkitchen.com${locale === "de" ? "/de" : ""}/resume`} />
      </Helmet>
      <PageHero id="cv" back={{ to: getLocalizedPath("/about", locale), label: t.back }} lead={t.lead} subject={t.subject} />
      <section className="k-wrap k-sec k-cv" aria-label={t.subject}>
        {show ? (
          <iframe className="k-cv__frame" src={NOTION_CV} title={t.frameTitle} loading="lazy" />
        ) : (
          <div className="k-legal__notice">
            <p>
              {t.notice} <Link to={getLocalizedPath("/privacy", locale)}>{t.policy}</Link>
            </p>
            <div className="k-hero__acts">
              <button type="button" className="k-btn k-btn--fill" onClick={() => setShow(true)}>
                {t.load}
              </button>
              <a className="k-link" href={NOTION_CV} target="_blank" rel="noopener noreferrer">
                {t.open} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        )}
      </section>
    </>
  );
};

Resume.propTypes = { locale: PropTypes.oneOf(["en", "de"]) };

export default Resume;
