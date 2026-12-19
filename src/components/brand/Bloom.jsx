import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { Leaf, PlantDefs } from "./Artichoke";
import { BLOOM_TUFT, BLOOM_BRACTS, MARK_STEM, COLORS } from "./artichoke";
import { useSvgId } from "./useSvgId";
import "./Bloom.css";

/* The end of the artichoke's journey: left on the stalk, it opens into a
   purple flower as it scrolls into view. Same engraved leaves and texture as the hero. */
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

  return (
    <svg ref={ref} className={`k-bloom ${className}`} viewBox="-240 -280 480 440" aria-hidden="true" focusable="false">
      <defs>
        <PlantDefs id={id} />
      </defs>
      <g className="k-bloom__tuft">
        {BLOOM_TUFT.map(([curve, dark], i) => (
          <path key={i} d={`M0 -60 Q ${curve}`} stroke={COLORS.flower[dark]} strokeWidth="5" strokeLinecap="round" fill="none" />
        ))}
      </g>
      <ellipse cx="0" cy="-58" rx="70" ry="16" fill="#6E3F66" />
      {/* the same engraved leaves, greys and texture as the hero artichoke */}
      <g className="k-bloom__bracts" filter={`url(#${id}-hm)`}>
        <path d={MARK_STEM} fill="#5a5a5a" stroke="#141414" strokeOpacity=".55" />
        {BLOOM_BRACTS.map(([w, h, a, dark], i) => (
          <Leaf key={i} leaf={{ w, h, a, x: 0, y: 10, u: 0, r: 0 }} fill={`url(#${id}-${dark ? "lfd" : "lf"})`} />
        ))}
      </g>
    </svg>
  );
};

Bloom.propTypes = { className: PropTypes.string };

export default Bloom;
