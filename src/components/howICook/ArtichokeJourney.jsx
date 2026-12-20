import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import Artichoke from "../brand/Artichoke";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

const SIZE = 100; /* the flyer's own width; it is scaled from there */
const clamp = (v) => Math.min(1, Math.max(0, v));
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const mix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, w: a.w + (b.w - a.w) * t });
const box = (node) => {
  const r = node.getBoundingClientRect();
  return { x: r.left, y: r.top, w: r.width, h: r.height };
};

/*
 * The hero artichoke travels down the page: it parks small at the right
 * edge while the work posters pass, then lands whole in "how I cook",
 * where it gets peeled. One drawing, moved with transform only.
 * With reduced motion nothing flies; both artichokes stay in place.
 */
const ArtichokeJourney = ({ heroRef, targetRef, onLand, Flyer = Artichoke }) => {
  const flyerRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const hero = heroRef.current;
    const target = targetRef.current;
    const flyer = flyerRef.current;
    const work = document.getElementById("work");
    if (reduced || !hero || !target || !flyer || !work) {
      onLand(true);
      return undefined;
    }

    let landed = null;
    let frame = 0;
    hero.style.visibility = "hidden";

    const update = () => {
      frame = 0;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const small = vw < 760;
      const from = box(hero);
      const to = box(target);
      const w = small ? 64 : 110;
      const park = { x: vw - w - (small ? 12 : 28), y: vh * 0.5 - w * 0.55, w };
      const toWork = clamp(window.scrollY / Math.max(1, work.offsetTop - 80));
      const toHow = clamp(1 - (to.y - (vh - to.h) / 2) / (vh * 0.85));
      const r = toHow > 0 ? mix(park, to, ease(toHow)) : mix(from, park, ease(toWork));
      const done = toHow >= 1;

      flyer.style.transform = `translate(${r.x}px, ${r.y}px) scale(${r.w / SIZE})`;
      flyer.style.opacity = done ? 0 : 1;
      target.style.opacity = done ? 1 : 0;
      if (done !== landed) {
        landed = done;
        onLand(done);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      hero.style.visibility = "";
      target.style.opacity = "";
    };
  }, [heroRef, targetRef, onLand, reduced]);

  return reduced ? null : <Flyer ref={flyerRef} className="k-flyer" style={{ width: SIZE, opacity: 0 }} />;
};

const refShape = PropTypes.shape({ current: PropTypes.any });

ArtichokeJourney.propTypes = {
  /* what travels: the green artichoke, or the wordmark's head */
  Flyer: PropTypes.elementType,
  heroRef: refShape.isRequired,
  targetRef: refShape.isRequired,
  /* told true when the artichoke has landed in "how I cook", false when it flies again */
  onLand: PropTypes.func.isRequired,
};

export default ArtichokeJourney;
