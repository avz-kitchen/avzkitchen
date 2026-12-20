import { useRef, useState } from "react";
import PropTypes from "prop-types";
import { Helmet } from "react-helmet";
import { useLocation } from "react-router-dom";
import { WordmarkHead } from "../brand/HeroWords";
import HomeHero from "../heroSection/HomeHero";
import HowICook from "../howICook/HowICook";
import ArtichokeJourney from "../howICook/ArtichokeJourney";
import WorkWall from "../work/WorkWall";
import AboutTeaser from "../aboutSection/AboutTeaser";
import TestKitchenTeaser from "../testKitchen/TestKitchenTeaser";
import ContactSection from "../contactSection/ContactSection";
import { getCopy } from "../../i18n/kitchen";

/* Homepage: hero → work → how I cook → about → test kitchen → contact */
const Home = ({ locale = "en" }) => {
  const seo = getCopy(locale).seo.home;
  /* the hero artichoke flies past the work into "how I cook" */
  const heroMarkRef = useRef(null);
  const howArtRef = useRef(null);
  const [arrived, setArrived] = useState(false);
  /* PREVIEW: ?hero=b shows hero variant B (see HomeHero) */
  const variant = new URLSearchParams(useLocation().search).get("hero") === "b" ? "b" : "a";

  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta
          name="description"
          content={seo.description}
        />
        <link rel="canonical" href={locale === "de" ? "https://avzkitchen.com/de" : "https://avzkitchen.com"} />
        <link rel="alternate" hrefLang="en" href="https://avzkitchen.com" />
        <link rel="alternate" hrefLang="de" href="https://avzkitchen.com/de" />
      </Helmet>
      <HomeHero locale={locale} markRef={heroMarkRef} variant={variant} key={variant} />
      <WorkWall locale={locale} />
      <HowICook locale={locale} artRef={howArtRef} arrived={arrived} />
      <ArtichokeJourney
        key={variant}
        heroRef={heroMarkRef}
        targetRef={howArtRef}
        onLand={setArrived}
        Flyer={variant === "b" ? WordmarkHead : undefined}
      />
      <AboutTeaser locale={locale} />
      <TestKitchenTeaser locale={locale} />
      <ContactSection locale={locale} />
    </>
  );
};

Home.propTypes = { locale: PropTypes.oneOf(["en", "de"]) };

export default Home;
