import { useState } from "react";
import PropTypes from "prop-types";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import PageHero from "../layout/PageHero";
import { getLocalizedPath } from "../../i18n/content";
import "./legal.css";

const FIGMA =
  "https://embed.figma.com/slides/YULynCE6HCIYtx8Hfkmpli/AVZ--Design-Portfolio--DE-?node-id=1-310&embed-host=share";
const FIGMA_OPEN = "https://www.figma.com/slides/YULynCE6HCIYtx8Hfkmpli/AVZ--Design-Portfolio--DE-?node-id=1-310";

const COPY = {
  en: {
    title: "Product design slides | Angelica Valenzuela",
    lead: "product",
    subject: "design",
    srTitle: "Product design portfolio slides",
    notice: "These slides are hosted on Figma. When you load them, your browser connects to Figma's servers in the USA and shares your IP address.",
    policy: "Privacy policy",
    load: "Load slides",
    open: "Open on Figma",
    frameTitle: "Product design portfolio slides (Figma)",
  },
  de: {
    title: "Produktdesign-Folien | Angelica Valenzuela",
    lead: "product",
    subject: "design",
    srTitle: "Produktdesign-Portfolio (Folien)",
    notice: "Diese Folien liegen bei Figma. Wenn du sie lädst, verbindet sich dein Browser mit Servern von Figma in den USA und überträgt deine IP-Adresse.",
    policy: "Datenschutzerklärung",
    load: "Folien laden",
    open: "Auf Figma öffnen",
    frameTitle: "Produktdesign-Portfolio (Figma-Folien)",
  },
};

/* Figma slides load only after a click (two-click solution), like the CV. */
const UXPortfolio = ({ locale = "en" }) => {
  const t = COPY[locale] || COPY.en;
  const [show, setShow] = useState(false);

  return (
    <>
      <Helmet>
        <title>{t.title}</title>
      </Helmet>
      <PageHero id="pd" lead={t.lead} subject={t.subject} srTitle={t.srTitle} />
      <section className="k-wrap k-sec k-cv" aria-label={t.srTitle}>
        {show ? (
          <iframe className="k-cv__frame" src={FIGMA} title={t.frameTitle} allowFullScreen />
        ) : (
          <div className="k-legal__notice">
            <p>
              {t.notice} <Link to={getLocalizedPath("/privacy", locale)}>{t.policy}</Link>
            </p>
            <div className="k-hero__acts">
              <button type="button" className="k-btn k-btn--fill" onClick={() => setShow(true)}>
                {t.load}
              </button>
              <a className="k-link" href={FIGMA_OPEN} target="_blank" rel="noopener noreferrer">
                {t.open} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        )}
      </section>
    </>
  );
};

UXPortfolio.propTypes = { locale: PropTypes.oneOf(["en", "de"]) };

export default UXPortfolio;
