import PropTypes from "prop-types";
import { COLORS } from "./artichoke";

/* Gradients for one artichoke drawing. Ids are prefixed so several
   drawings can sit on the same page without clashing. */
const stops = (colors, offsets) =>
  colors.map((color, i) => <stop key={color + i} offset={offsets[i]} stopColor={color} />);

const ArtichokeDefs = ({ id }) => (
  <defs>
    <linearGradient id={`${id}-lf`} x1="0" y1="1" x2="0" y2="0">
      {stops(COLORS.leaf, [0, 0.45, 0.82, 1])}
    </linearGradient>
    <linearGradient id={`${id}-lfd`} x1="0" y1="1" x2="0" y2="0">
      {stops(COLORS.leafDark, [0, 0.5, 0.85, 1])}
    </linearGradient>
    <linearGradient id={`${id}-st`} x1="0" y1="0" x2="1" y2="0">
      {stops(COLORS.stem, [0, 0.5, 1])}
    </linearGradient>
    <radialGradient id={`${id}-ht`} cx=".5" cy=".35" r=".7">
      {stops(COLORS.heart, [0, 0.6, 1])}
    </radialGradient>
    <radialGradient id={`${id}-pn`} cx=".42" cy=".38" r=".7">
      {stops(COLORS.pan, [0, 0.55, 1])}
    </radialGradient>
  </defs>
);

ArtichokeDefs.propTypes = { id: PropTypes.string.isRequired };

export default ArtichokeDefs;
