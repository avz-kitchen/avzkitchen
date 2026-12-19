import { useRef } from "react";
import PropTypes from "prop-types";
import { Helmet } from "react-helmet";
import HomeHero from "../heroSection/HomeHero";
import HowICook from "../howICook/HowICook";
import ArtichokeJourney from "../howICook/ArtichokeJourney";
import SignatureDishes from "../project/SignatureDishes";
import AboutTeaser from "../aboutSection/AboutTeaser";
import TestKitchenTeaser from "../testKitchen/TestKitchenTeaser";
import ContactSection from "../contactSection/ContactSection";
import { getCopy } from "../../i18n/kitchen";

/* Homepage: hero → how I cook → signature dishes → contact → about → test kitchen (AV, Dec 19) */
const Home = ({ locale = "en" }) => {
  /* the hero artichoke travels into the story: both ends share refs */
  const heroMarkRef = useRef(null);
  const seo = getCopy(locale).seo.home;
  const storyRef = useRef(null);
  const storySvgRef = useRef(null);
  const storyPlantRef = useRef(null);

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
      <HomeHero locale={locale} markRef={heroMarkRef} />
      <HowICook locale={locale} sectionRef={storyRef} svgRef={storySvgRef} plantRef={storyPlantRef} />
      <ArtichokeJourney
        heroMarkRef={heroMarkRef}
        storyRef={storyRef}
        storySvgRef={storySvgRef}
        storyPlantRef={storyPlantRef}
      />
      <SignatureDishes locale={locale} />
      <ContactSection locale={locale} />
      <AboutTeaser locale={locale} />
      <TestKitchenTeaser locale={locale} />
    </>
  );
};

Home.propTypes = { locale: PropTypes.oneOf(["en", "de"]) };

export default Home;
