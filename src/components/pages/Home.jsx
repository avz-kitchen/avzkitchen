import PropTypes from "prop-types";
import { Helmet } from "react-helmet";
import HomePoster from "../heroSection/HomePoster";
import HowICook from "../howICook/HowICook";
import SignatureDishes from "../project/SignatureDishes";
import AboutTeaser from "../aboutSection/AboutTeaser";
import TestKitchenTeaser from "../testKitchen/TestKitchenTeaser";
import ContactSection from "../contactSection/ContactSection";
import { getCopy } from "../../i18n/kitchen";

/* Homepage: living-poster hero → work → how I cook → contact → about → test kitchen (AV, Dec 19) */
const Home = ({ locale = "en" }) => {
  const seo = getCopy(locale).seo.home;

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
      <HomePoster locale={locale} />
      <SignatureDishes locale={locale} />
      <HowICook locale={locale} />
      <ContactSection locale={locale} />
      <AboutTeaser locale={locale} />
      <TestKitchenTeaser locale={locale} />
    </>
  );
};

Home.propTypes = { locale: PropTypes.oneOf(["en", "de"]) };

export default Home;
