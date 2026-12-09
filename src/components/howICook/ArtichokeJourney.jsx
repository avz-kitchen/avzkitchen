import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import PlantMark from "../brand/PlantMark";
import { PLANT_BOX, STORY_VIEW } from "../brand/artichoke";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a, b, t) => a + (b - a) * t;

/* where the plant sits on screen inside the story svg (viewBox "meet") */
const plantRectIn = (svg) => {
  const box = svg.getBoundingClientRect();
  const scale = Math.min(box.width / STORY_VIEW.w, box.height / STORY_VIEW.h);
  const offX = (box.width - STORY_VIEW.w * scale) / 2;
  const offY = (box.height - STORY_VIEW.h * scale) / 2;
  return {
    left: box.left + offX + (PLANT_BOX.x - STORY_VIEW.x) * scale,
    top: box.top + offY + (PLANT_BOX.y - STORY_VIEW.y) * scale,
    width: PLANT_BOX.w * scale,
    height: PLANT_BOX.h * scale,
  };
};

/*
 * The hero artichoke travels down into "how I cook" as the hero scrolls
 * away, then hands over to the story artichoke, which gets peeled.
 * Only this one trip: it does not wander through other sections.
 * With reduced motion nothing moves; both artichokes simply stay put.
 */
const ArtichokeJourney = ({ heroMarkRef, storySvgRef, storyPlantRef, storyRef }) => {
  const travelerRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const hero = heroMarkRef.current;
    const svg = storySvgRef.current;
    const plant = storyPlantRef.current;
    const story = storyRef.current;
    const traveler = travelerRef.current;
    if (!hero || !svg || !plant || !story || !traveler) return undefined;

    const show = (node, visible) => {
      node.style.visibility = visible ? "visible" : "hidden";
    };

    if (reduced) {
      show(hero, true);
      show(plant, true);
      show(traveler, false);
      return undefined;
    }

    let ticking = false;
    const frame = () => {
      ticking = false;
      const header = parseFloat(getComputedStyle(story.firstElementChild).top) || 0;
      const end = Math.max(1, story.getBoundingClientRect().top + window.scrollY - header);
      const t = clamp(window.scrollY / end);

      if (t <= 0 || t >= 1) {
        show(traveler, false);
        show(hero, t <= 0);
        show(plant, t >= 1);
        return;
      }

      const from = hero.getBoundingClientRect();
      const to = plantRectIn(svg);
      const k = ease(t);
      const width = lerp(from.width, to.width, k);
      const height = lerp(from.height, to.height, k);
      const x = lerp(from.left, to.left, k);
      const y = lerp(from.top, to.top, k);
      const tilt = Math.sin(t * Math.PI) * -12;

      traveler.style.width = `${to.width}px`;
      traveler.style.height = `${to.height}px`;
      traveler.style.transform = `translate(${x}px, ${y}px) scale(${width / to.width}, ${height / to.height}) translate(${to.width / 2}px, ${to.height / 2}px) rotate(${tilt}deg) translate(${-to.width / 2}px, ${-to.height / 2}px)`;
      show(traveler, true);
      show(hero, false);
      show(plant, false);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(frame);
      }
    };

    frame();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      show(hero, true);
      show(plant, true);
    };
  }, [heroMarkRef, storySvgRef, storyPlantRef, storyRef, reduced]);

  return <PlantMark ref={travelerRef} className="k-journey" style={{ visibility: "hidden" }} />;
};

const refShape = PropTypes.shape({ current: PropTypes.any });

ArtichokeJourney.propTypes = {
  heroMarkRef: refShape.isRequired,
  storySvgRef: refShape.isRequired,
  storyPlantRef: refShape.isRequired,
  storyRef: refShape.isRequired,
};

export default ArtichokeJourney;
