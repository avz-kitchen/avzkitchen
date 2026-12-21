/*
 * One place to read projects ("dishes") from data.json.
 * Components never filter or slug the raw JSON themselves.
 */
import data from "./data.json";

export const toSlug = (title = "") => title.trim().replace(/\s+/g, "-").toLowerCase();

const all = data.portfolio.map((project) => ({
  ...project,
  slug: project.slug || toSlug(project.title),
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

/*
 * The homepage poster wall: featured three first, then the rest.
 * kind sets the small vertical label (filters use the same chapters as
 * the work page, see getChapterProjects); logo is a
 * one-colour plum version (no logo file yet: the name stands in).
 */
const WALL = [
  ["naturgut", "NATURGUT", "shop", "m-naturgut"],
  ["partner-tech", "Partner Tech", "webapp", "m-partner-tech"],
  ["wdr-radio-app", "WDR Radio App", "app", "m-wdr"],
  ["leo-org", "LEO.org", "app", "m-leo"],
  ["onua", "onua", "shop", "m-onua"],
  ["booking-app", "Booking App", "app"],
  ["keywi-music-app", "Keywi", "app", "m-keywi"],
  ["hssho", "HsSHo", "brand", "m-hssho"],
  ["madam-do", "Madam Do", "brand", "m-madamdo"],
];

export const getWall = () =>
  WALL.map(([slug, name, kind, logo]) => {
    const project = getProjectBySlug(slug);
    return project && { ...project, name, kind, logo: logo && `/optimized/project/logos/${logo}.webp` };
  }).filter(Boolean);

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

/*
 * My role on a project. Roles in data.json are best guesses from the
 * case study text until AV confirms them (see the PR description).
 */
export const getRole = (project, locale = "en") =>
  (locale === "de" && project.roleDe) || project.role || "";

/* only real http(s) links count as a live site */
export const getLiveUrl = (project) =>
  typeof project.demo === "string" && /^https?:\/\//.test(project.demo) ? project.demo : null;
