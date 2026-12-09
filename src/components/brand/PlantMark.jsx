import { forwardRef, useMemo } from "react";
import PropTypes from "prop-types";
import ArtichokeDefs from "./ArtichokeDefs";
import StoryPlant from "./StoryPlant";
import { PLANT_VIEWBOX, storyLeaves } from "./artichoke";
import { useSvgId } from "./useSvgId";

/* The whole story artichoke as a standalone, decorative svg:
   used in the hero and for the artichoke that travels on scroll. */
const PlantMark = forwardRef(function PlantMark({ className = "", style }, ref) {
  const id = useSvgId("pm");
  const leaves = useMemo(() => storyLeaves(), []);
  return (
    <svg ref={ref} className={className} style={style} viewBox={PLANT_VIEWBOX} aria-hidden="true" focusable="false">
      <ArtichokeDefs id={id} />
      <StoryPlant leaves={leaves} gradientId={id} />
    </svg>
  );
});

PlantMark.propTypes = { className: PropTypes.string, style: PropTypes.object };

export default PlantMark;
