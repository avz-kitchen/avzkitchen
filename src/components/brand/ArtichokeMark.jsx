import PropTypes from "prop-types";
import ArtichokeDefs from "./ArtichokeDefs";
import { MARK_LEAVES, MARK_STEM, COLORS, leafPath } from "./artichoke";
import { useSvgId } from "./useSvgId";

/* The static artichoke: logo, hero mark and the small heading icon.
   Always decorative, so it is hidden from screen readers. */
const ArtichokeMark = ({ className = "", stem = true }) => {
  const id = useSvgId("am");
  return (
    <svg
      className={className}
      viewBox={stem ? "-220 -440 440 600" : "-200 -420 400 500"}
      aria-hidden="true"
      focusable="false"
    >
      <ArtichokeDefs id={id} />
      {stem && <path d={MARK_STEM} fill={`url(#${id}-st)`} />}
      {MARK_LEAVES.map(([w, h, x, y, rotate, dark], i) => (
        <path
          key={i}
          d={leafPath(w, h)}
          fill={`url(#${id}-${dark ? "lfd" : "lf"})`}
          stroke={COLORS.outline}
          strokeOpacity=".3"
          strokeWidth="2"
          transform={`translate(${x} ${y}) rotate(${rotate})`}
        />
      ))}
    </svg>
  );
};

ArtichokeMark.propTypes = {
  className: PropTypes.string,
  stem: PropTypes.bool,
};

export default ArtichokeMark;
