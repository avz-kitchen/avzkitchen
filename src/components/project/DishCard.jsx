import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { getLocalizedPath } from "../../i18n/content";
import { getCopy } from "../../i18n/kitchen";
import { getLiveUrl, getRole, getTagline } from "../../data/projects";

/*
 * The one card: a 4:5 image, the dish name and one line.
 * "full" adds the two actions used on the dishes page.
 */
const DishCard = ({ project, locale = "en", full = false, line, headingLevel = 3 }) => {
  const t = getCopy(locale).dishes;
  const href = getLocalizedPath(`/work/${project.slug}`, locale);
  const live = getLiveUrl(project);
  const Heading = `h${headingLevel}`;
  const caption = line ?? getTagline(project);

  if (!full) {
    return (
      <Link className="k-card" to={href}>
        <span className="k-card__img">
          <img src={project.image} alt={project.imageAlt} width="800" height="1000" loading="lazy" decoding="async" />
        </span>
        <span>
          <Heading>{project.title}</Heading>
          <p>{caption}</p>
        </span>
      </Link>
    );
  }

  return (
    <article className="k-card">
      <Link className="k-card__img" to={href} tabIndex={-1} aria-hidden="true">
        <img src={project.image} alt="" width="800" height="1000" loading="lazy" decoding="async" />
      </Link>
      <div>
        <Heading>{project.title}</Heading>
        {getRole(project, locale) && <p className="k-card__role">{getRole(project, locale)}</p>}
        <p>{caption}</p>
        <div className="k-card__acts">
          <Link className="k-link" to={href}>
            {t.view} <span className="k-sr">: {project.title}</span>
            <span aria-hidden="true">→</span>
          </Link>
          {live && (
            <a className="k-link" href={live} target="_blank" rel="noopener noreferrer">
              {t.live} <span className="k-sr">: {project.title} (opens in a new tab)</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

DishCard.propTypes = {
  project: PropTypes.shape({
    slug: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    image: PropTypes.string,
    imageAlt: PropTypes.string,
  }).isRequired,
  locale: PropTypes.oneOf(["en", "de"]),
  full: PropTypes.bool,
  line: PropTypes.string,
  headingLevel: PropTypes.oneOf([2, 3, 4]),
};

export default DishCard;
