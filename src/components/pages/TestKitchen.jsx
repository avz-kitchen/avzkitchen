import PropTypes from "prop-types";
import { Helmet } from "react-helmet";
import PageHero from "../layout/PageHero";
import { experiments, getFeaturedExperiment } from "../../data/testKitchen";
import { getLocalizedPath } from "../../i18n/content";
import { getCopy } from "../../i18n/kitchen";
import "./testkitchen.css";

/*
 * Test kitchen: self-initiated AI experiments (option D on the canvas).
 * Hero → one featured experiment written as a recipe (dark) →
 * the notebook: every experiment as one row (cream).
 */
const formatDate = (value, locale) => {
  if (!value) return "";
  const [year, month] = value.split("-").map(Number);
  return new Intl.DateTimeFormat(locale === "de" ? "de-DE" : "en-GB", { month: "short", year: "numeric" }).format(
    new Date(year, (month || 1) - 1, 1)
  );
};

const TestKitchen = ({ locale = "en" }) => {
  const t = getCopy(locale).testKitchen;
  const seo = getCopy(locale).seo.testKitchen;
  const dish = getFeaturedExperiment();
  const canonical = `https://avzkitchen.com${locale === "de" ? "/de" : ""}/test-kitchen`;
  const steps = [
    ["craving", dish.recipe?.craving],
    ["pantry", dish.pantry?.join(" / ")],
    ["method", dish.recipe?.method],
    ["taste", dish.recipe?.taste],
  ].filter(([, text]) => text);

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

      <section className="k-dark k-tk-feat" aria-labelledby="tk-feat-h">
        <div className="k-wrap k-tk-feat__grid">
          <a className="k-tk-feat__img" href={dish.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
            <img
              src={dish.image}
              srcSet={`${dish.imageSmall} 640w, ${dish.image} 1280w`}
              sizes="(max-width: 860px) 100vw, 58vw"
              width="1280"
              height="800"
              alt=""
              loading="lazy"
              decoding="async"
            />
          </a>
          <div className="k-tk-feat__text">
            <p className="k-lab k-accent">{t.featured}</p>
            <h2 className="k-tk-feat__name" id="tk-feat-h">
              {dish.name}
              <span className="k-mute"> {dish.issue}</span>
            </h2>
            <dl className="k-tk-steps">
              {steps.map(([key, text]) => (
                <div key={key}>
                  <dt>{t.steps[key]}</dt>
                  <dd className="k-mute">{text}</dd>
                </div>
              ))}
            </dl>
            {dish.url && (
              <a className="k-link k-tk-feat__go" href={dish.url} target="_blank" rel="noopener noreferrer">
                {t.visit} <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="k-wrap k-sec k-tk-book" aria-labelledby="tk-book-h">
        <div className="k-tk-book__side">
          <h2 className="k-tk-book__title" id="tk-book-h">
            {t.notebook[0]} <strong>{t.notebook[1]}</strong>
          </h2>
          {t.notebookIntro && <p className="k-mute">{t.notebookIntro}</p>}
        </div>
        <ul className="k-tk-rows" role="list">
          {experiments.map((item) => {
            const live = item.status === "live" && item.url;
            const Row = live ? "a" : "div";
            const rowProps = live ? { href: item.url, target: "_blank", rel: "noopener noreferrer" } : {};
            return (
              <li key={item.slug}>
                <Row className="k-tk-row" {...rowProps}>
                  <span className="k-tk-row__date k-mute">{formatDate(item.date, locale)}</span>
                  <span className="k-tk-row__name">
                    <span>{item.name}</span>
                    <span className="k-mute">{item.issue}</span>
                  </span>
                  <span className="k-tk-row__pantry k-mute">{item.pantry?.join(" / ")}</span>
                  <span className="k-tk-row__state">
                    {live ? (
                      <>
                        {t.live} <span aria-hidden="true">↗</span>
                      </>
                    ) : (
                      t.simmering
                    )}
                  </span>
                </Row>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
};

TestKitchen.propTypes = { locale: PropTypes.oneOf(["en", "de"]) };

export default TestKitchen;
