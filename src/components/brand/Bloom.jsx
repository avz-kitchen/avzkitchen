import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { HeatFilter } from "./Artichoke";
import { BLOOM_TUFT, BLOOM_BRACTS, MARK_STEM, COLORS, leafPath } from "./artichoke";
import { useSvgId } from "./useSvgId";
import "./Bloom.css";

/* The end of the artichoke's journey: left on the stalk, it opens into a
   purple flower as it scrolls into view. Same engraved look as the hero. */
const Bloom = ({ className = "" }) => {
  const id = useSvgId("bl");
  const ref = useRef(null);

  useEffect(() => {
    const svg = ref.current;
    let frame = 0;
    const update = () => {
      frame = 0;
      const p = Math.min(1, Math.max(0, (window.innerHeight - svg.getBoundingClientRect().top) / (window.innerHeight * 0.55)));
      svg.style.setProperty("--open", (1 - (1 - p) ** 3).toFixed(3));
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
    };
  }, []);

  /* filled once under the heat-map filter, then once as ink outlines */
  const bracts = (outline) =>
    BLOOM_BRACTS.map(([w, h, rotate, dark], i) => (
      <path
        key={i}
        d={leafPath(w, h)}
        fill={outline ? "none" : `url(#${id}-${dark ? "d" : "l"})`}
        transform={`translate(0 10) rotate(${rotate})`}
      />
    ));

  return (
    <svg ref={ref} className={`k-bloom ${className}`} viewBox="-240 -280 480 440" aria-hidden="true" focusable="false">
      <defs>
        <HeatFilter id={`${id}-hm`} />
        <linearGradient id={`${id}-l`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#3a3a3a" />
          <stop offset=".5" stopColor="#7a7a7a" />
          <stop offset="1" stopColor="#c8c8c8" />
        </linearGradient>
        <linearGradient id={`${id}-d`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#2a2a2a" />
          <stop offset=".55" stopColor="#5e5e5e" />
          <stop offset="1" stopColor="#a8a8a8" />
        </linearGradient>
      </defs>
      <g className="k-bloom__tuft">
        {BLOOM_TUFT.map(([curve, dark], i) => (
          <path key={i} d={`M0 -60 Q ${curve}`} stroke={COLORS.flower[dark]} strokeWidth="5" strokeLinecap="round" fill="none" />
        ))}
      </g>
      <ellipse cx="0" cy="-58" rx="70" ry="16" fill="#6E3F66" />
      <g className="k-bloom__bracts">
        <g filter={`url(#${id}-hm)`}>
          <path d={MARK_STEM} fill="#6a6a6a" />
          {bracts(false)}
        </g>
        <g stroke="#141414" strokeOpacity=".55" strokeWidth="1.6">
          {bracts(true)}
        </g>
      </g>
    </svg>
  );
};

Bloom.propTypes = { className: PropTypes.string };

export default Bloom;
