import { useRef } from "react";
import PropTypes from "prop-types";
import { Helmet } from "react-helmet";
import HomeHero from "../heroSection/HomeHero";
import HowICook from "../howICook/HowICook";
import ArtichokeJourney from "../howICook/ArtichokeJourney";
import SignatureDishes from "../project/SignatureDishes";
import AboutTeaser from "../aboutSection/AboutTeaser";
import ContactSection from "../contactSection/ContactSection";

/* Lean homepage: hero → how I cook → signature dishes → about → contact */
const Home = ({ locale = "en" }) => {
  /* the hero artichoke travels into the story: both ends share refs */
  const heroMarkRef = useRef(null);
  const storyRef = useRef(null);
  const storySvgRef = useRef(null);
  const storyPlantRef = useRef(null);

  return (
    <>
      <Helmet>
        <title>AVZ kitchen | UX design and React development for founders and businesses</title>
        <meta
          name="description"
          content="Angelica Valenzuela (AVZ kitchen) designs and builds websites, Shopify shops and React web apps for founders and businesses in Germany and Europe. UX audits, e-commerce design and accessibility."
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
      <AboutTeaser locale={locale} />
      <ContactSection locale={locale} />
    </>
  );
};

Home.propTypes = { locale: PropTypes.oneOf(["en", "de"]) };

export default Home;
