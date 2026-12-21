import PropTypes from "prop-types";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import ContactStrip from "../contactSection/ContactStrip";
import ProjectJSONLD from "../structuredData/ProjectJSONLD";
import { getLiveUrl, getNextProject, getRole } from "../../data/projects";
import { getLocalizedPath } from "../../i18n/content";
import { getCopy, fill } from "../../i18n/kitchen";
import "./dish.css";
import PageHero from "../layout/PageHero";
import ChapterVideo from "../project/ChapterVideo";
import ChapterGallery from "../project/ChapterGallery";
import ChapterStats from "../project/ChapterStats";
import DishOutcome from "../project/DishOutcome";

/* Case study chapters come from data.json: "dropdowns" for UX projects,
   or the branding fields (text, title2, design) for brand projects. */
const getChapters = (project) => {
  if (project.dropdowns?.length) return project.dropdowns;
  return [
    project.text && { title: project.title2 || project.subtitle, text: `<p>${project.text}</p>`, image: project.flow },
    project.design && { title: "the system", text: "", image: project.design },
  ].filter(Boolean);
};

/*
 * One dish (case study): giant name, a row of facts, a big hero image,
 * the story in numbered chapters, what was learned, then the next dish.
 */
const ProjectDetail = ({ project, locale = "en" }) => {
  const t = getCopy(locale).dish;
  const live = getLiveUrl(project);
  const next = getNextProject(project.slug);
  const chapters = getChapters(project);
  const hero = project.main || project.image;
  const canonical = `https://avzkitchen.com${locale === "de" ? "/de" : ""}/work/${project.slug}`;

  return (
    <>
      <Helmet>
        <title>{fill(getCopy(locale).seo.dish, { title: project.title, subtitle: project.subtitle })}</title>
        <meta name="description" content={project.shortDesc || project.desc?.slice(0, 155)} />
        <link rel="canonical" href={canonical} />
        <meta property="og:image" content={`https://avzkitchen.com${project.image}`} />
      </Helmet>
      <ProjectJSONLD project={project} />

      <PageHero
        id="dish"
        back={{ to: getLocalizedPath("/work", locale), label: t.back }}
        aside={t.caseStudy}
        eyebrow={project.skills || []}
        subject={project.title.toLowerCase()}
        srTitle={`${project.title}: ${project.subtitle}`}
        note={`“${project.subtitle}”`}
      >

        <div className="k-dish-facts">
          <div>
            <span className="k-lab k-accent">{t.role}</span>
            <span>{getRole(project, locale) || (project.type === "Branding" ? "Branding" : project.category)}</span>
            {t.context[project.context] && <span className="k-mute">{t.context[project.context]}</span>}
            {(project.team || project.teamDe) && (
              <span className="k-mute">{(locale === "de" && project.teamDe) || project.team}</span>
            )}
          </div>
          <div>
            <span className="k-lab k-accent">{t.platforms}</span>
            <span>{(project.skills || []).slice(0, 3).join(" · ")}</span>
          </div>
          {project.year && (
            <div>
              <span className="k-lab k-accent">{t.year}</span>
              <span>{project.year}</span>
            </div>
          )}
          <div>
            <span className="k-lab k-accent">{t.live}</span>
            {live ? (
              <a className="k-link" href={live} target="_blank" rel="noopener noreferrer">
                {t.visit} <span aria-hidden="true">↗</span>
                <span className="k-sr"> (opens in a new tab)</span>
              </a>
            ) : project.pdfUrl ? (
              <a className="k-link" href={project.pdfUrl} target="_blank" rel="noopener noreferrer">
                {t.brandBook} <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <span className="k-mute">–</span>
            )}
          </div>
        </div>

        <figure className="k-dish-hero">
          <img src={hero} alt={project.imageAlt} width="1300" height="1000" fetchPriority="high" decoding="async" />
        </figure>
      </PageHero>

      <section className="k-wrap" aria-label={project.subtitle}>
        <p className="k-dish-big">{project.desc}</p>
      </section>

      {chapters.length > 0 && (
        <section className="k-wrap k-dish-steps" aria-label={t.steps}>
          {chapters.map((chapter, i) => (
            <article className="k-dish-step" key={chapter.title + i}>
              <span className="k-dish-step__num">{String(i + 1).padStart(2, "0")}</span>
              <h2>{chapter.title}</h2>
              {/* chapter text is our own HTML from data.json */}
              <div className="k-dish-step__body k-mute" dangerouslySetInnerHTML={{ __html: chapter.text }} />
              {chapter.stats && <ChapterStats stats={chapter.stats} locale={locale} />}
              {chapter.video && (
                <figure className="k-dish-step__img k-dish-step__img--video">
                  <ChapterVideo
                    src={chapter.video.src}
                    poster={chapter.video.poster}
                    label={chapter.video.label || chapter.title}
                    width={chapter.video.width}
                    height={chapter.video.height}
                  />
                </figure>
              )}
              {!chapter.video && chapter.image && (
                <figure className="k-dish-step__img">
                  <img
                    src={chapter.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    onError={(event) => {
                      /* a missing image should not leave an empty frame */
                      event.currentTarget.parentElement.hidden = true;
                    }}
                  />
                </figure>
              )}
              {chapter.gallery &&
                [].concat(chapter.gallery).map((gallery) => (
                  <ChapterGallery key={gallery.label} gallery={gallery} locale={locale} />
                ))}
            </article>
          ))}
        </section>
      )}

      {project.outcome && <DishOutcome outcome={project.outcome} locale={locale} labels={t} />}

      {project.conclusion && (
        <section className="k-wrap k-dish-result" aria-labelledby="dish-result-h">
          <h2 className="k-lab k-accent" id="dish-result-h">
            {t.result}
          </h2>
          <p>{project.conclusion}</p>
        </section>
      )}

      <section className="k-sec k-dark k-dish-next-wrap" aria-labelledby="dish-next-h">
        <div className="k-wrap k-dish-next">
          <div>
            <h2 className="k-lab k-accent" id="dish-next-h">
              {t.next}
            </h2>
            <Link className="k-dish-next__name" to={getLocalizedPath(`/work/${next.slug}`, locale)}>
              {next.title.toLowerCase()} <span aria-hidden="true">→</span>
            </Link>
            <p className="k-mute">{next.subtitle}</p>
          </div>
          <img src={next.image} alt="" width="800" height="1000" loading="lazy" decoding="async" />
        </div>
      </section>

      <ContactStrip locale={locale} />
    </>
  );
};

ProjectDetail.propTypes = {
  project: PropTypes.shape({
    slug: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    subtitle: PropTypes.string,
    shortDesc: PropTypes.string,
    desc: PropTypes.string,
    conclusion: PropTypes.string,
    category: PropTypes.string,
    type: PropTypes.string,
    year: PropTypes.string,
    skills: PropTypes.arrayOf(PropTypes.string),
    main: PropTypes.string,
    image: PropTypes.string,
    imageAlt: PropTypes.string,
    pdfUrl: PropTypes.string,
    role: PropTypes.string,
    roleDe: PropTypes.string,
    context: PropTypes.oneOf(["client", "self"]),
    dropdowns: PropTypes.arrayOf(PropTypes.object),
    outcome: PropTypes.object,
    team: PropTypes.string,
    teamDe: PropTypes.string,
  }).isRequired,
  locale: PropTypes.oneOf(["en", "de"]),
};

export default ProjectDetail;
