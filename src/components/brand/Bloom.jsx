import { useRef } from "react";
import PropTypes from "prop-types";
import ArtichokeDefs from "./ArtichokeDefs";
import { BLOOM_TUFT, BLOOM_BRACTS, MARK_STEM, COLORS, leafPath } from "./artichoke";
import { useSvgId } from "./useSvgId";
import { useInView } from "../../hooks/useInView";
import "./Bloom.css";

/* An artichoke left on the stalk opens into a purple flower.
   It opens once when it scrolls into view. */
const Bloom = ({ className = "" }) => {
  const id = useSvgId("bl");
  const ref = useRef(null);
  const open = useInView(ref, { threshold: 0.4 });

  return (
    <div className={`k-bloom ${className}`}>
      <svg ref={ref} className={`k-bloom__svg${open ? " is-open" : ""}`} viewBox="-240 -280 480 440" aria-hidden="true" focusable="false">
        <ArtichokeDefs id={id} />
        <g className="k-bloom__tuft">
          {BLOOM_TUFT.map(([curve, dark], i) => (
            <path
              key={i}
              d={`M0 -60 Q ${curve}`}
              stroke={COLORS.flower[dark]}
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />
          ))}
        </g>
        <ellipse cx="0" cy="-58" rx="70" ry="16" fill="#6E3F66" />
        <g className="k-bloom__bracts">
          {BLOOM_BRACTS.map(([w, h, rotate, dark], i) => (
            <path
              key={i}
              d={leafPath(w, h)}
              fill={`url(#${id}-${dark ? "lfd" : "lf"})`}
              stroke={COLORS.outline}
              strokeOpacity=".3"
              strokeWidth="2"
              transform={`translate(0 10) rotate(${rotate})`}
            />
          ))}
        </g>
        <path d={MARK_STEM} fill={`url(#${id}-st)`} />
      </svg>
    </div>
  );
};

Bloom.propTypes = { className: PropTypes.string };

export default Bloom;
