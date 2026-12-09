import { Fragment } from "react";
import PropTypes from "prop-types";
import { Helmet } from "react-helmet";
import DishRow from "../project/DishRow";
import ContactStrip from "../contactSection/ContactStrip";
import { useActiveSection } from "../../hooks/useActiveSection";
import { CHAPTERS, getChapterProjects } from "../../data/projects";
import { getCopy, fill } from "../../i18n/kitchen";
import "./dishes.css";

/*
 * All dishes: a giant title, a sticky chapter bar, then one chapter per
 * category with a giant word, two small taglines, a statement and a
 * sideways row of cards.
 */
const Portfolio = ({ locale = "en" }) => {
  const t = getCopy(locale).dishesPage;
  const chapters = CHAPTERS.map((chapter) => ({
    ...chapter,
    copy: t.chapters[chapter.id],
    projects: getChapterProjects(chapter.id),
  })).filter((chapter) => chapter.copy && chapter.projects.length);

  const active = useActiveSection(["all", ...chapters.map((chapter) => chapter.id)], "-40% 0px -55% 0px") || "all";
  const canonical = `https://avzkitchen.com${locale === "de" ? "/de" : ""}/portfolio`;

  return (
    <>
      <Helmet>
        <title>Projects: UX design, Shopify and React work | AVZ kitchen</title>
        <meta
          name="description"
          content="Case studies by Angelica Valenzuela (AVZ kitchen): Shopify and Amazon e-commerce design, React front-end development, accessible app design and branding."
        />
        <link rel="canonical" href={canonical} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Projects by AVZ kitchen",
            url: canonical,
            author: { "@type": "Person", name: "Angelica Valenzuela" },
          })}
        </script>
      </Helmet>

      <section className="k-wrap k-dishes-top" id="all" aria-labelledby="dishes-h1">
        <h1 className="k-sr" id="dishes-h1">
          {t.h1}
        </h1>
        <p className="k-dishes-title" aria-hidden="true">
          <span>{t.word1}</span>
          <b>{t.word2}</b>
        </p>
        <p className="k-dishes-intro">
          {t.intro} <span className="k-mute">{t.introMute}</span>
        </p>
      </section>

      <div className="k-fbar">
        <div className="k-wrap">
          <nav aria-label={t.filter}>
            <a href="#all" aria-current={active === "all" ? "true" : undefined}>
              {t.all}
            </a>
            {chapters.map((chapter) => (
              <Fragment key={chapter.id}>
                <i aria-hidden="true">/</i>
                <a href={`#${chapter.id}`} aria-current={active === chapter.id ? "true" : undefined}>
                  {chapter.copy.name}
                </a>
              </Fragment>
            ))}
          </nav>
        </div>
      </div>

      {chapters.map((chapter, i) => (
        <section key={chapter.id} className="k-wrap k-chapter" id={chapter.id} aria-labelledby={`${chapter.id}-h`}>
          <span className="k-lab k-accent">
            {t.chapter} {String(i + 1).padStart(2, "0")}
          </span>
          <div className="k-chapter__word">
            <p aria-hidden="true">
              {chapter.copy.left.map((word, n) => (
                <Fragment key={word}>
                  {n > 0 && <br />}
                  {word}
                </Fragment>
              ))}
            </p>
            <h2 id={`${chapter.id}-h`}>{chapter.copy.word}</h2>
            <p aria-hidden="true">
              {chapter.copy.right.map((word, n) => (
                <Fragment key={word}>
                  {n > 0 && <br />}
                  {word}
                </Fragment>
              ))}
            </p>
          </div>
          <p className="k-chapter__statement">{chapter.copy.statement}</p>
          <DishRow
            projects={chapter.projects}
            locale={locale}
            label={chapter.copy.name}
            labels={{
              count: t.count,
              countOne: t.countOne,
              prev: fill(t.prev, { name: chapter.copy.name }),
              next: fill(t.next, { name: chapter.copy.name }),
            }}
          />
        </section>
      ))}

      <div className="k-dishes-gap" />
      <ContactStrip locale={locale} />
    </>
  );
};

Portfolio.propTypes = { locale: PropTypes.oneOf(["en", "de"]) };

export default Portfolio;
