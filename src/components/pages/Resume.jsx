import PropTypes from "prop-types";
import { Helmet } from "react-helmet";
import { useSearchParams } from "react-router-dom";
import PageHero from "../layout/PageHero";
import { getLocalizedPath } from "../../i18n/content";
import { getLegal } from "../../i18n/legal";
import { CV_FILES, CV_PERSON, CV_VERSIONS } from "../../data/cv";
import "./cv.css";

const KEYS = ["freelance", "career"];

const Entry = ({ item }) => (
  <article className="k-cvdoc__entry">
    <header>
      <h4>
        {item.role} <span className="k-cvdoc__org">· {item.org}</span>
      </h4>
      <p className="k-cvdoc__meta">
        {item.when} · {item.place}
      </p>
    </header>
    <ul>
      {item.points.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>
  </article>
);

Entry.propTypes = { item: PropTypes.object.isRequired };

const SideList = ({ title, items }) => (
  <section className="k-cvdoc__side-sec">
    <h3>{title}</h3>
    <ul className="k-cvdoc__facts">
      {items.map((item) => (
        <li key={item.h}>
          <strong>{item.h}</strong>
          {(item.where || item.when) && <span>{[item.where, item.when].filter(Boolean).join(" · ")}</span>}
          {item.note && <span className="k-cvdoc__note">{item.note}</span>}
        </li>
      ))}
    </ul>
  </section>
);

SideList.propTypes = { title: PropTypes.string.isRequired, items: PropTypes.array.isRequired };

/* The CV as a real document: the same markup is printed to the PDFs at
   build time (scripts/cv-pdf.mjs), so what recruiters download matches
   the page. */
const CvSheet = ({ version }) => {
  const cv = CV_VERSIONS[version];
  return (
    <article className="k-cvdoc" lang="en" aria-label="CV of Angelica Valenzuela">
      <header className="k-cvdoc__head">
        <div>
          <h2 className="k-cvdoc__name">
            <span className="k-display__lead">{CV_PERSON.first} </span>
            <span className="k-display__subject">{CV_PERSON.last}</span>
          </h2>
          <p className="k-cvdoc__role">{CV_PERSON.role}</p>
          <p className="k-cvdoc__meta">{CV_PERSON.location}</p>
        </div>
        <ul className="k-cvdoc__contact">
          {CV_PERSON.contact.map((c) => (
            <li key={c.href}>
              <a href={c.href}>{c.label}</a>
            </li>
          ))}
        </ul>
      </header>

      <p className="k-cvdoc__summary">{cv.summary}</p>

      <div className="k-cvdoc__body">
        <div className="k-cvdoc__main">
          <section>
            <h3>{cv.experienceTitle}</h3>
            {cv.experience.map((item) => (
              <Entry key={`${item.org}-${item.when}`} item={item} />
            ))}
          </section>
          {cv.employment && (
            <section>
              <h3>{cv.employmentTitle}</h3>
              {cv.employment.map((item) => (
                <Entry key={`${item.org}-${item.when}`} item={item} />
              ))}
            </section>
          )}
        </div>

        <aside className="k-cvdoc__side">
          <section className="k-cvdoc__side-sec">
            <h3>Skills</h3>
            {cv.skills.map((group) => (
              <p key={group.h} className="k-cvdoc__skills">
                <strong>{group.h}</strong>
                {group.items.join(" / ")}
              </p>
            ))}
          </section>
          <SideList title="Certifications" items={cv.certifications} />
          <SideList title={cv.educationTitle} items={cv.education} />
          <SideList title="Languages" items={cv.languages} />
        </aside>
      </div>
    </article>
  );
};

CvSheet.propTypes = { version: PropTypes.oneOf(KEYS).isRequired };

const Resume = ({ locale = "en" }) => {
  const t = getLegal(locale).cv;
  const [params, setParams] = useSearchParams();
  const version = KEYS.includes(params.get("v")) ? params.get("v") : "freelance";
  const canonical = `https://avzkitchen.com${locale === "de" ? "/de" : ""}/resume`;

  return (
    <>
      <Helmet>
        <title>{t.seoTitle}</title>
        <meta name="description" content={t.seoDescription} />
        <link rel="canonical" href={canonical} />
      </Helmet>
      <PageHero
        id="cv"
        className="k-cv__hero"
        back={{ to: getLocalizedPath("/about", locale), label: t.back }}
        lead={t.lead}
        subject={t.subject}
        intro={t.intro}
      >
        <ul className="k-cv__downloads">
          {KEYS.map((key) => (
            <li key={key}>
              <a
                className={`k-btn${key === version ? " k-btn--fill" : ""}`}
                href={CV_FILES[key]}
                download
                type="application/pdf"
              >
                {t.download[key]} <span aria-hidden="true">↓</span>
                <span className="k-sr"> ({t.pdf})</span>
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="k-wrap k-cv" aria-labelledby="cv-preview-h">
        <div className="k-cv__bar">
          <h2 className="k-lab k-mute" id="cv-preview-h">
            {t.preview}
          </h2>
          <div className="k-cv__switch" role="group" aria-label={t.pick}>
            {KEYS.map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={key === version}
                onClick={() => setParams(key === "freelance" ? {} : { v: key }, { replace: true })}
              >
                {t.versions[key]}
              </button>
            ))}
          </div>
        </div>
        <CvSheet version={version} />
      </section>
    </>
  );
};

Resume.propTypes = { locale: PropTypes.oneOf(["en", "de"]) };

export default Resume;
