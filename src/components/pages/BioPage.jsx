import PropTypes from "prop-types";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import PageHero from "../layout/PageHero";
import ContactStrip from "../contactSection/ContactStrip";
import { getLocalizedPath } from "../../i18n/content";
import { getCopy } from "../../i18n/kitchen";
import { CV_PATH, GITHUB_URL, LINKEDIN_URL } from "../../data/site";
import "./bio.css";

/* About page: who I am, in four short paragraphs, the facts, the tools, the links. */
const BioPage = ({ locale = "en" }) => {
  const copy = getCopy(locale);
  const t = copy.bio;
  const home = getLocalizedPath("/", locale);
  const canonical = `https://avzkitchen.com${locale === "de" ? "/de" : ""}/about`;
  const newTab = copy.hero.newTab;

  return (
    <>
      <Helmet>
        <title>{t.seo.title}</title>
        <meta name="description" content={t.seo.description} />
        <link rel="canonical" href={canonical} />
        <link rel="alternate" hrefLang="en" href="https://avzkitchen.com/bio" />
        <link rel="alternate" hrefLang="de" href="https://avzkitchen.com/de/about" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            url: canonical,
            mainEntity: {
              "@type": "Person",
              name: "Angelica Valenzuela",
              jobTitle: "UX designer and React developer",
              image: "https://avzkitchen.com/optimized/about/avz-profile.webp",
              address: { "@type": "PostalAddress", addressLocality: "Freiburg im Breisgau", addressCountry: "DE" },
              sameAs: [LINKEDIN_URL, GITHUB_URL],
              knowsAbout: copy.services.pantry,
            },
          })}
        </script>
      </Helmet>

      <PageHero
        id="bio"
        back={{ to: home, label: copy.services.back }}
        eyebrow={t.eyebrow}
        lead={t.lead}
        subject={t.subject}
        srTitle={t.h1}
        note={t.note}
      />

      <section className="k-wrap k-bio" aria-label={t.factsLabel}>
        <figure className="k-bio__portrait">
          <img src="/optimized/about/avz-profile.webp" alt={t.portraitAlt} width="516" height="516" decoding="async" />
        </figure>
        <div className="k-bio__text">
          {t.text.map((paragraph, i) => (
            <p key={i} className={i === 0 ? "k-lead" : undefined}>
              {paragraph}
            </p>
          ))}
          <dl className="k-bio__facts">
            {t.facts.map(([term, value]) => (
              <div key={term}>
                <dt className="k-lab k-accent">{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p className="k-bio__links">
            <span className="k-lab k-mute">{t.links}</span>
            <a className="k-link" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              LinkedIn <span aria-hidden="true">↗</span>
              <span className="k-sr"> {newTab}</span>
            </a>
            <a className="k-link" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              GitHub <span aria-hidden="true">↗</span>
              <span className="k-sr"> {newTab}</span>
            </a>
            <Link className="k-link" to={getLocalizedPath(CV_PATH, locale)}>
              {copy.hero.cv} <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </section>

      <section className="k-wrap k-sec" aria-labelledby="tools-h">
        <h2 className="k-title" id="tools-h">
          {t.toolsTitle}
          {t.toolsSr && <span className="k-sr">{t.toolsSr}</span>}
        </h2>
        <ul className="k-bio__tools">
          {copy.services.pantry.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </section>

      <ContactStrip locale={locale} />
    </>
  );
};

BioPage.propTypes = { locale: PropTypes.oneOf(["en", "de"]) };

export default BioPage;
