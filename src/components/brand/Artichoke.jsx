import { forwardRef, useMemo } from "react";
import PropTypes from "prop-types";
import { leafPath, storyLeaves } from "./artichoke";
import { useSvgId } from "./useSvgId";
import "./artichoke.css";

/*
 * The engraved artichoke: grey drawing, ink outlines and veins, turned
 * into an earthy moss heat map with paper grain by one SVG filter.
 * stage 0 whole · 1 outer leaves peeled · 2 the heart · 3 heart in the pan.
 * Stages change with CSS transitions only (transform + opacity).
 */
const HEART = "M0 -175 C 74 -175, 100 -92, 84 -30 C 72 12, 34 28, 0 28 C -34 28 -72 12 -84 -30 C -100 -92 -74 -175 0 -175Z";
const FIBRES = [-56, -40, -24, -8, 8, 24, 40, 56]
  .map((x) => `M${x} -168 C ${x * 1.25} -120 ${x * 1.15} -60 ${x * 0.7} 10`)
  .join(" ");
const STEM = "M-10 20 C-12 70,-9 110,-13 150 L13 150 C9 110,12 70,10 20Z";
const HATCH = Array.from({ length: 26 }, (_, i) => `M${-190 + i * 14} ${123 + Math.round(27 * Math.sin((i / 25) * Math.PI))} l-3 -26`).join(" ");
const n = (v) => v.toFixed(1);

/* moss → straw heat map plus grain, clipped to the drawing itself */
export const HeatFilter = ({ id }) => (
  <filter id={id} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
    <feGaussianBlur in="SourceGraphic" stdDeviation=".5" result="b" />
    <feColorMatrix in="b" type="saturate" values="0" result="g" />
    <feComponentTransfer in="g" result="h">
      <feFuncR type="table" tableValues="0.16 0.30 0.45 0.66 0.90" />
      <feFuncG type="table" tableValues="0.21 0.38 0.55 0.73 0.87" />
      <feFuncB type="table" tableValues="0.14 0.24 0.33 0.52 0.66" />
    </feComponentTransfer>
    <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4" result="n" />
    <feColorMatrix in="n" type="saturate" values="0" result="ng" />
    <feComposite in="h" in2="ng" operator="arithmetic" k1="0" k2="1" k3=".24" k4="-.12" result="hg" />
    <feComposite in="hg" in2="SourceAlpha" operator="in" />
  </filter>
);

HeatFilter.propTypes = { id: PropTypes.string.isRequired };

/* the filter and the two leaf greys every engraved drawing shares */
export const PlantDefs = ({ id }) => (
  <>
    <HeatFilter id={`${id}-hm`} />
    <linearGradient id={`${id}-lf`} x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stopColor="#3a3a3a" />
      <stop offset=".55" stopColor="#8a8a8a" />
      <stop offset="1" stopColor="#c4c4c4" />
    </linearGradient>
    <linearGradient id={`${id}-lfd`} x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stopColor="#262626" />
      <stop offset=".55" stopColor="#666" />
      <stop offset="1" stopColor="#9c9c9c" />
    </linearGradient>
  </>
);

PlantDefs.propTypes = { id: PropTypes.string.isRequired };

export const Leaf = ({ leaf, fill }) => {
  const { w, h } = leaf;
  const dir = leaf.u === 0 ? (leaf.r % 2 ? 1 : -1) : Math.sign(leaf.u);
  const vars = { "--dx": `${Math.round(dir * (140 + Math.abs(leaf.u) * 240))}px`, "--dy": `${240 + leaf.r * 10}px`, "--rt": `${dir * 70}deg` };
  const side = (s) =>
    `M${n(s * w * 0.3)} ${n(-h * 0.18)} C ${n(s * w * 0.22)} ${n(-h * 0.45)}, ${n(s * w * 0.14)} ${n(-h * 0.66)}, ${n(s * w * 0.05)} ${n(-h * 0.82)}`;
  return (
    <g className={`k-ak__lf${leaf.r <= 3 ? " is-outer" : ""}`} style={vars}>
      <g transform={`translate(${n(leaf.x)} ${n(leaf.y)}) rotate(${n(leaf.a)})`}>
        <path d={leafPath(w, h)} fill={fill} stroke="#141414" strokeOpacity=".6" strokeWidth="1.1" />
        <path d={`M0 ${n(-h * 0.08)} C ${n(w * 0.06)} ${n(-h * 0.4)}, ${n(w * 0.04)} ${n(-h * 0.7)}, 0 ${n(-h * 0.9)}`} stroke="#1c1c1c" strokeOpacity=".45" strokeWidth=".9" fill="none" />
        <path d={`${side(-1)} ${side(1)}`} stroke="#1c1c1c" strokeOpacity=".22" strokeWidth=".7" fill="none" />
      </g>
    </g>
  );
};

Leaf.propTypes = { leaf: PropTypes.object.isRequired, fill: PropTypes.string.isRequired };

const Artichoke = forwardRef(function Artichoke({ stage = 0, className = "", label, style }, ref) {
  const id = useSvgId("ak");
  const leaves = useMemo(() => storyLeaves(), []);
  const url = (name) => `url(#${id}-${name})`;
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true, focusable: "false" };
  const edge = { stroke: "#0E080F", strokeOpacity: ".7", strokeWidth: "1.1" };

  return (
    <svg ref={ref} className={`k-ak is-s${stage} ${className}`} style={style} viewBox="-300 -440 600 640" {...a11y}>
      <defs>
        <PlantDefs id={id} />
        <radialGradient id={`${id}-ht`} cx=".5" cy=".38" r=".7">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".55" stopColor="#cfcfcf" />
          <stop offset="1" stopColor="#7a7a7a" />
        </radialGradient>
        <radialGradient id={`${id}-core`}>
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-pb`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2C1E2F" />
          <stop offset="1" stopColor="#120A13" />
        </linearGradient>
        <radialGradient id={`${id}-pi`} cx=".42" cy=".4" r=".7">
          <stop offset="0" stopColor="#2E2031" />
          <stop offset=".7" stopColor="#1A101B" />
          <stop offset="1" stopColor="#0F0810" />
        </radialGradient>
        <radialGradient id={`${id}-ph`}>
          <stop offset="0" stopColor="#fff" stopOpacity=".13" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* the pan, behind the heart (step 3 only) */}
      <g className="k-ak__pan">
        <ellipse cx="-20" cy="182" rx="210" ry="20" fill="#1E1320" opacity=".12" />
        <path d="M150 96 C 200 90, 250 82, 318 74 C 334 72, 342 84, 330 94 C 262 104, 206 112, 156 124 Z" fill="#2C1E2F" stroke="#0E080F" strokeOpacity=".5" />
        <circle cx="320" cy="84" r="5.5" fill="#F5F3EE" />
        <path d="M-222 110 A202 62 0 0 0 182 110 L174 152 A194 56 0 0 1 -214 152 Z" fill={url("pb")} {...edge} />
        <path d={HATCH} stroke="#fff" strokeOpacity=".07" />
        <ellipse cx="-20" cy="110" rx="202" ry="62" fill="#3B2A3E" {...edge} />
        <ellipse cx="-20" cy="113" rx="182" ry="50" fill={url("pi")} {...edge} strokeOpacity=".6" />
        <ellipse cx="-62" cy="104" rx="108" ry="15" fill={url("ph")} />
        <path d="M-210 104 A202 62 0 0 1 170 98" fill="none" stroke="#fff" strokeOpacity=".16" strokeWidth="1.6" />
      </g>

      <g filter={url("hm")}>
        <path className="k-ak__stem" d={STEM} fill="#5a5a5a" stroke="#141414" strokeOpacity=".55" />
        <g className="k-ak__heart">
          <path d={HEART} fill={url("ht")} stroke="#141414" strokeOpacity=".55" strokeWidth="1.1" />
          <path d={FIBRES} stroke="#3a3a3a" strokeWidth=".8" fill="none" opacity=".45" />
        </g>
        {leaves.map((leaf, i) => (
          <Leaf key={i} leaf={leaf} fill={url(leaf.dark ? "lfd" : "lf")} />
        ))}
        <ellipse className="k-ak__core" cx="0" cy="-120" rx="130" ry="160" fill={url("core")} />
      </g>

      {/* the pan's front lip, over the heart */}
      <path className="k-ak__pan" d="M-222 110 A202 62 0 0 0 182 110 A182 50 0 0 1 -202 113 Z" fill="#3B2A3E" {...edge} />
    </svg>
  );
});

Artichoke.propTypes = {
  stage: PropTypes.oneOf([0, 1, 2, 3]),
  className: PropTypes.string,
  /* with a label it is an image for screen readers, otherwise decorative */
  label: PropTypes.string,
  style: PropTypes.object,
};

export default Artichoke;
