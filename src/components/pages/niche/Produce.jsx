import PropTypes from "prop-types";

/* Flat produce drawn for the niche hero: a citrus slice and a leaf.
   Decorative only, hidden from screen readers. */
const leaf = (w, h) =>
  `M0 0 C ${w} ${-h * 0.25}, ${w * 0.75} ${-h * 0.85}, 0 ${-h} C ${-w * 0.75} ${-h * 0.85}, ${-w} ${-h * 0.25}, 0 0 Z`;

const segment = (i, n) => {
  const a = (2 * Math.PI * i) / n + 0.06;
  const b = (2 * Math.PI * (i + 1)) / n - 0.06;
  const mid = (a + b) / 2;
  const p = (r, t) => `${(r * Math.cos(t)).toFixed(1)} ${(r * Math.sin(t)).toFixed(1)}`;
  return `M${p(6, mid)} L${p(84, a)} A84 84 0 0 1 ${p(84, b)} Z`;
};

export const Citrus = ({ rind, flesh, pith, segments = 10 }) => (
  <svg viewBox="-104 -104 208 208" aria-hidden="true" focusable="false">
    <circle r="100" fill={rind} />
    <circle r="90" fill={pith} />
    {Array.from({ length: segments }, (_, i) => (
      <path key={i} d={segment(i, segments)} fill={flesh} />
    ))}
  </svg>
);

Citrus.propTypes = {
  rind: PropTypes.string.isRequired,
  flesh: PropTypes.string.isRequired,
  pith: PropTypes.string.isRequired,
  segments: PropTypes.number,
};

export const Leaf = ({ fill, vein }) => (
  <svg viewBox="-60 -170 120 180" aria-hidden="true" focusable="false">
    <path d={leaf(60, 165)} fill={fill} />
    <path d="M0 0 L0 -150" stroke={vein} strokeWidth="3" />
  </svg>
);

Leaf.propTypes = { fill: PropTypes.string.isRequired, vein: PropTypes.string.isRequired };
