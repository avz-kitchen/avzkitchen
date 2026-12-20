import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { CHAPTERS, getChapterProjects, getTagline, getWall } from "../../data/projects";
import { getLocalizedPath } from "../../i18n/content";
import { getCopy } from "../../i18n/kitchen";
import "./workWall.css";

const WALL = getWall();
/* the same filters as the work page: one chapter list for the whole site */
const CHAPTER_SLUGS = Object.fromEntries(
  CHAPTERS.map(({ id }) => [id, new Set(getChapterProjects(id).map((project) => project.slug))])
);
const FILTER_IDS = CHAPTERS.map(({ id }) => id).filter((id) => WALL.some((p) => CHAPTER_SLUGS[id].has(p.slug)));
const smooth = () => (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");

/*
 * Selected work: the names drive the wall. Tap a name (or an arrow) and
 * the poster row scrolls to it; swipe the row and the name follows.
 * Posters show the client logo, and the screen on hover or focus.
 */
const WorkWall = ({ locale = "en" }) => {
  const t = getCopy(locale).dishes;
  const chapters = getCopy(locale).dishesPage.chapters;
  const filters = [["all", t.filters.all], ...FILTER_IDS.map((id) => [id, chapters[id].name])];
  const [filter, setFilter] = useState("all");
  const [cur, setCur] = useState(0);
  const trackRef = useRef(null);
  const cards = useRef([]);
  const list = filter === "all" ? WALL : WALL.filter((p) => CHAPTER_SLUGS[filter].has(p.slug));

  /* card position inside the scrolled row */
  const offset = (i) => {
    const track = trackRef.current;
    return cards.current[i].getBoundingClientRect().left - track.getBoundingClientRect().left;
  };

  const goTo = (i) => {
    const next = Math.min(Math.max(i, 0), list.length - 1);
    trackRef.current.scrollTo({ left: trackRef.current.scrollLeft + offset(next), behavior: smooth() });
    setCur(next);
  };

  useEffect(() => {
    trackRef.current.scrollLeft = 0;
    setCur(0);
  }, [filter]);

  /* swiping the row moves the current name */
  useEffect(() => {
    const track = trackRef.current;
    let timer;
    const onScroll = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const i = cards.current.findIndex((card, k) => card && offset(k) + card.offsetWidth / 2 >= 0);
        if (i >= 0) setCur(i);
      }, 90);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      track.removeEventListener("scroll", onScroll);
    };
  }, [filter]);

  cards.current.length = list.length;

  return (
    <section className="k-sec k-wall" id="work" aria-labelledby="work-h">
      <div className="k-wrap">
        <div className="k-wall__hd">
          <h2 className="k-title" id="work-h">
            {t.title}
          </h2>
          <div className="k-chips" role="group" aria-label={t.filterLabel}>
            {filters.map(([key, label]) => (
              <button key={key} type="button" className="k-chip" aria-pressed={filter === key} onClick={() => setFilter(key)}>
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="k-wall__names">
          {list.map((project, i) => (
            <button key={project.slug} type="button" aria-current={i === cur} onClick={() => goTo(i)}>
              {project.name}
            </button>
          ))}
        </div>

        <div className="k-wall__track" ref={trackRef} tabIndex={0} role="region" aria-label={t.track}>
          {list.map((project, i) => (
            <Link
              key={project.slug}
              ref={(node) => (cards.current[i] = node)}
              className={`k-poster${i === cur ? " is-on" : ""}`}
              to={getLocalizedPath(`/work/${project.slug}`, locale)}
            >
              <span className="k-poster__im">
                {project.logo ? (
                  <img className="k-poster__logo" src={project.logo} alt="" loading="lazy" decoding="async" />
                ) : (
                  <span className="k-poster__wm" aria-hidden="true">
                    {project.name}
                  </span>
                )}
                <img className="k-poster__shot" src={project.image} alt="" loading="lazy" decoding="async" />
                <span className="k-poster__kind">{t.kinds[project.kind]}</span>
              </span>
              <span className="k-poster__name">{project.name}</span>
              {/* what was done (skills), not the client's slogan */}
              <span className="k-poster__meta">
                <span>{getTagline(project, 3)}</span>
              </span>
            </Link>
          ))}
        </div>

        <div className="k-wall__bar">
          <Link to={getLocalizedPath("/work", locale)} className="k-link">
            {t.all} <span aria-hidden="true">→</span>
          </Link>
          <div className="k-arrows">
            <button type="button" className="k-arrow" aria-label={t.prev} onClick={() => goTo(cur - 1)}>
              ←
            </button>
            <span className="k-arrows__count">
              {cur + 1} / {list.length}
            </span>
            <button type="button" className="k-arrow" aria-label={t.next} onClick={() => goTo(cur + 1)}>
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

WorkWall.propTypes = { locale: PropTypes.oneOf(["en", "de"]) };

export default WorkWall;
