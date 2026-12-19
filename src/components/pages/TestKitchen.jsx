import PropTypes from "prop-types";
import { Helmet } from "react-helmet";
import PageHero from "../layout/PageHero";
import ExperimentIndex from "../testKitchen/ExperimentIndex";
import { getLocalizedPath } from "../../i18n/content";
import { getCopy } from "../../i18n/kitchen";
import "../testKitchen/testKitchenTeaser.css";

/* Test kitchen: self-initiated AI experiments. The page hero, then the
   same index + poster as on the homepage, with every experiment. */
const TestKitchen = ({ locale = "en" }) => {
  const t = getCopy(locale).testKitchen;
  const seo = getCopy(locale).seo.testKitchen;
  const canonical = `https://avzkitchen.com${locale === "de" ? "/de" : ""}/test-kitchen`;

  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <link rel="canonical" href={canonical} />
        <link rel="alternate" hrefLang="en" href="https://avzkitchen.com/test-kitchen" />
        <link rel="alternate" hrefLang="de" href="https://avzkitchen.com/de/test-kitchen" />
      </Helmet>

      <PageHero
        id="tk"
        back={{ to: getLocalizedPath("/", locale), label: t.back }}
        eyebrow={t.eyebrow}
        lead={t.title[0]}
        subject={t.title[1]}
        srTitle={t.srTitle}
        intro={t.intro}
      />

      <section className="k-tkt" aria-label={t.notebook.join(" ")}>
        <div className="k-wrap k-sec">
          <ExperimentIndex locale={locale} headingLevel={2} />
        </div>
      </section>
    </>
  );
};

TestKitchen.propTypes = { locale: PropTypes.oneOf(["en", "de"]) };

export default TestKitchen;
