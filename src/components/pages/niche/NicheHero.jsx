import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import ArtichokeMark from "../../brand/ArtichokeMark";
import { Citrus, Leaf } from "./Produce";

/*
 * Niche hero, eFood-style poster (canvas "Service page · full page"):
 * one giant word across the page, produce floating in front of and
 * behind the letters, a centred line, and the headline running off the
 * bottom edge. Produce follows the pointer and falls away on scroll.
 * Motion is transform/opacity only, driven by three CSS variables
 * (--mx, --my, --p) and switched off for prefers-reduced-motion.
 */
const orange = <Citrus rind="#e8892f" flesh="#f0a868" pith="#fbe3c4" />;
const lemon = <Citrus rind="#e2c64a" flesh="#f2dc6a" pith="#fbf3c8" segments={8} />;
const choke = <ArtichokeMark />;
const leafGreen = <Leaf fill="#5D7A4E" vein="#8FA670" />;
const leafSage = <Leaf fill="#C9D3A0" vein="#8FA670" />;
const leafPlum = <Leaf fill="#B48AD8" vein="#8E5CB8" />;

/* x, y, w, h in px on a 1440 × 824 poster; z 1 = behind the word, 3 = in front;
   d = pointer depth, r = tilt, t = float seconds, f = [x, y, turn] when it falls */
const PIECES = [
  { art: choke, x: 840, y: 150, w: 250, h: 390, z: 1, d: -16, r: -6, t: 7, f: [0, 260, 0] },
  { art: orange, x: 250, y: 500, w: 220, h: 220, z: 3, d: 26, r: 0, t: 8, f: [-360, 620, -140], alt: true },
  { art: choke, x: 1030, y: 470, w: 270, h: 420, z: 3, d: 30, r: 20, t: 9, f: [380, 560, 90] },
  { art: lemon, x: 1225, y: 175, w: 120, h: 120, z: 1, d: -12, r: 0, t: 6, f: [300, 700, 200], alt: true },
  { art: leafGreen, x: 95, y: 120, w: 110, h: 170, z: 3, d: 20, r: -30, t: 7, f: [-300, 640, -200] },
  { art: choke, x: 640, y: 690, w: 150, h: 235, z: 1, d: -10, r: -14, t: 10, f: [-120, 600, -60], alt: true, small: true },
  { art: leafGreen, x: 330, y: 700, w: 80, h: 120, z: 3, d: 34, r: 40, t: 6, f: [-200, 560, 180], small: true },
  { art: leafSage, x: 560, y: 90, w: 90, h: 130, z: 3, d: 24, r: -20, t: 7, f: [-80, 720, -260], alt: true },
  { art: leafPlum, x: 1150, y: 330, w: 80, h: 120, z: 3, d: 28, r: 30, t: 6, f: [260, 700, 220] },
];

const cq = (px) => `${(px / 14.4).toFixed(3)}cqw`;

const NicheHero = ({ word, scale = 1, meta, headline }) => {
  const ref = useRef(null);

  useEffect(() => {
    const hero = ref.current;
    if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const canHover = window.matchMedia("(hover: hover)").matches;
    let frame = 0;
    let mx = 0;
    let my = 0;
    const paint = () => {
      frame = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / 700));
      hero.style.setProperty("--mx", mx.toFixed(3));
      hero.style.setProperty("--my", my.toFixed(3));
      hero.style.setProperty("--p", p.toFixed(3));
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onMove = (event) => {
      const box = hero.getBoundingClientRect();
      if (event.clientY > box.bottom) return;
      mx = ((event.clientX - box.left) / box.width - 0.5) * 2;
      my = ((event.clientY - box.top) / box.height - 0.5) * 2;
      request();
    };
    window.addEventListener("scroll", request, { passive: true });
    if (canHover) window.addEventListener("pointermove", onMove, { passive: true });
    request();
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="k-nh" ref={ref} aria-labelledby="np-h1" style={{ "--nh-scale": scale }}>
      <div className="k-nh__stage">
        <p className="k-nh__word" aria-hidden="true">
          {word}
        </p>
        {PIECES.map((piece, i) => (
          <div
            key={i}
            className={`k-nh__piece${piece.small ? " k-nh__piece--small" : ""}`}
            style={{
              left: cq(piece.x),
              top: cq(piece.y),
              width: cq(piece.w),
              height: cq(piece.h),
              zIndex: piece.z,
              "--d": piece.d,
              "--fx": piece.f[0],
              "--fy": piece.f[1],
              "--fr": piece.f[2],
            }}
          >
            <div
              className={`k-nh__bob${piece.alt ? " k-nh__bob--alt" : ""}`}
              style={{ "--r": `${piece.r}deg`, animationDuration: `${piece.t}s` }}
            >
              {piece.art}
            </div>
          </div>
        ))}
      </div>
      <div className="k-nh__meta">
        <p>{meta[0]}</p>
        <p>{meta[1]}</p>
      </div>
      <h1 className="k-nh__tag" id="np-h1">
        {headline[0]}
        <span className="k-sr"> {headline[1]}</span>
      </h1>
    </section>
  );
};

NicheHero.propTypes = {
  word: PropTypes.string.isRequired,
  scale: PropTypes.number,
  meta: PropTypes.arrayOf(PropTypes.string).isRequired,
  headline: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default NicheHero;
