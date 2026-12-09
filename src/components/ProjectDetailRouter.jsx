import PropTypes from "prop-types";
import { Link, useParams } from "react-router-dom";
import ProjectDetail from "./pages/ProjectDetail";
import { getProjectBySlug } from "../data/projects";
import { getLocalizedPath } from "../i18n/content";
import { getCopy } from "../i18n/kitchen";

/* /portfolio/:projectUrl → the matching dish, or a friendly not-found */
const ProjectDetailRouter = ({ locale = "en" }) => {
  const { projectUrl } = useParams();
  const project = getProjectBySlug(projectUrl);
  const t = getCopy(locale).dish;

  if (!project) {
    return (
      <section className="k-wrap k-sec k-page">
        <h1 className="k-title">{t.notFound}</h1>
        <p>
          <Link className="k-link" to={getLocalizedPath("/portfolio", locale)}>
            {t.back} <span aria-hidden="true">→</span>
          </Link>
        </p>
      </section>
    );
  }

  return <ProjectDetail key={project.slug} project={project} locale={locale} />;
};

ProjectDetailRouter.propTypes = { locale: PropTypes.oneOf(["en", "de"]) };

export default ProjectDetailRouter;
