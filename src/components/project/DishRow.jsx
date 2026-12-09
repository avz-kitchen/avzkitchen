import { useCallback, useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import DishCard from "./DishCard";
import { fill } from "../../i18n/kitchen";

/* A sideways row of dish cards with previous / next buttons.
   The row itself is focusable and scrolls with the arrow keys. */
const DishRow = ({ projects, locale, label, labels }) => {
  const rowRef = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const row = rowRef.current;
    if (!row) return;
    setEdges({
      start: row.scrollLeft < 4,
      end: row.scrollLeft + row.clientWidth >= row.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    const row = rowRef.current;
    update();
    row.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      row.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const move = (direction) => {
    const row = rowRef.current;
    const card = row.querySelector(".k-card");
    const gap = parseFloat(getComputedStyle(row).columnGap) || 24;
    row.scrollBy({ left: direction * ((card?.offsetWidth || 300) + gap), behavior: "smooth" });
  };

  const onKeyDown = (event) => {
    if (event.target !== rowRef.current) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    }
  };

  return (
    <>
      <div ref={rowRef} className="k-row" tabIndex={0} role="region" aria-label={label} onKeyDown={onKeyDown}>
        {projects.map((project) => (
          <DishCard key={project.slug} project={project} locale={locale} full />
        ))}
      </div>
      <div className="k-rowctl">
        <span className="k-mute">{projects.length === 1 ? labels.countOne : fill(labels.count, { n: projects.length })}</span>
        <div>
          <button type="button" className="k-btn" onClick={() => move(-1)} disabled={edges.start} aria-label={labels.prev}>
            ←
          </button>
          <button type="button" className="k-btn" onClick={() => move(1)} disabled={edges.end} aria-label={labels.next}>
            →
          </button>
        </div>
      </div>
    </>
  );
};

DishRow.propTypes = {
  projects: PropTypes.arrayOf(PropTypes.object).isRequired,
  locale: PropTypes.oneOf(["en", "de"]),
  label: PropTypes.string.isRequired,
  labels: PropTypes.shape({ count: PropTypes.string, countOne: PropTypes.string, prev: PropTypes.string, next: PropTypes.string }).isRequired,
};

export default DishRow;
