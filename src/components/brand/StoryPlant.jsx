import PropTypes from "prop-types";
import { COLORS, STEM_PATH, leafPath } from "./artichoke";

/* The story artichoke (stem + leaves) as SVG children. Gradients come
   from an <ArtichokeDefs id={gradientId} /> in the same svg. */
const StoryPlant = ({ leaves, gradientId, leafRefs, stemRef }) => (
  <>
    <path ref={stemRef} d={STEM_PATH} fill={`url(#${gradientId}-st)`} />
    {leaves.map((leaf, i) => (
      <path
        key={i}
        ref={leafRefs ? (node) => (leafRefs.current[i] = node) : undefined}
        d={leafPath(leaf.w, leaf.h)}
        fill={`url(#${gradientId}-${leaf.dark ? "lfd" : "lf"})`}
        stroke={COLORS.outline}
        strokeOpacity=".35"
        strokeWidth="1.5"
        transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.a})`}
      />
    ))}
  </>
);

StoryPlant.propTypes = {
  leaves: PropTypes.arrayOf(PropTypes.object).isRequired,
  gradientId: PropTypes.string.isRequired,
  leafRefs: PropTypes.shape({ current: PropTypes.array }),
  stemRef: PropTypes.oneOfType([PropTypes.func, PropTypes.shape({ current: PropTypes.any })]),
};

export default StoryPlant;
