import PropTypes from "prop-types";
import { Helmet } from "react-helmet";

const SITE = "https://avzkitchen.com";

/* CreativeWork structured data for one case study */
const ProjectJSONLD = ({ project }) => {
  if (!project) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    headline: `${project.title}: ${project.subtitle}`,
    description: project.shortDesc || project.desc,
    url: `${SITE}/portfolio/${project.slug}`,
    image: `${SITE}${project.image}`,
    keywords: (project.skills || []).join(", "),
    dateCreated: project.year ? `${project.year}-${project.month || "01"}` : undefined,
    author: { "@type": "Person", name: "Angelica Valenzuela", url: SITE },
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
  );
};

ProjectJSONLD.propTypes = {
  project: PropTypes.shape({
    slug: PropTypes.string,
    title: PropTypes.string,
    subtitle: PropTypes.string,
    shortDesc: PropTypes.string,
    desc: PropTypes.string,
    image: PropTypes.string,
    skills: PropTypes.arrayOf(PropTypes.string),
    year: PropTypes.string,
    month: PropTypes.string,
  }),
};

export default ProjectJSONLD;
