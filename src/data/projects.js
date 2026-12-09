/*
 * One place to read projects ("dishes") from data.json.
 * Components never filter or slug the raw JSON themselves.
 */
import data from "./data.json";

export const toSlug = (title = "") => title.trim().replace(/\s+/g, "-").toLowerCase();

const all = data.portfolio.map((project) => ({
  ...project,
  slug: toSlug(project.title),
  image: project.card || project.main || project.img,
  imageAlt: project.cardAlt || project.title,
}));

export const getProjects = () => all;

export const getProjectBySlug = (slug = "") =>
  all.find((project) => project.slug === slug.toLowerCase()) || null;

/* the three signature dishes on the homepage, in this order */
const SIGNATURE = ["naturgut", "partner-tech", "wdr-radio-app"];

export const getSignatureDishes = () =>
  SIGNATURE.map(getProjectBySlug).filter(Boolean);

/* the next dish after this one, wrapping around */
export const getNextProject = (slug) => {
  const index = all.findIndex((project) => project.slug === slug);
  return all[(index + 1) % all.length];
};

/*
 * Chapters on the dishes page. A project shows in every chapter whose
 * categories or skills match, so one dish can sit in two chapters.
 */
export const CHAPTERS = [
  { id: "e-commerce", match: ["E-Commerce", "Amazon", "Shopify", "E-Commerce Design"] },
  { id: "web-development", match: ["Web Development", "React", "Fullstack Development"] },
  { id: "ux-ui", match: ["App", "UX/UI", "Accessibility"] },
  { id: "branding", match: ["Branding", "Illustration"] },
];

export const getChapterProjects = (chapterId) => {
  const chapter = CHAPTERS.find((item) => item.id === chapterId);
  if (!chapter) return [];
  return all.filter(
    (project) =>
      chapter.match.includes(project.category) ||
      (project.skills || []).some((skill) => chapter.match.includes(skill))
  );
};

/* "UX/UI · Amazon · Shopify": the first three skills, for card captions */
export const getTagline = (project, count = 3) => (project.skills || []).slice(0, count).join(" · ");

/* only real http(s) links count as a live site */
export const getLiveUrl = (project) =>
  typeof project.demo === "string" && /^https?:\/\//.test(project.demo) ? project.demo : null;
