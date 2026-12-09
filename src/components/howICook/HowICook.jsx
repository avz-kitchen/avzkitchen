import { useEffect, useMemo, useRef, useState } from "react";
import PropTypes from "prop-types";
import ArtichokeDefs from "../brand/ArtichokeDefs";
import { COLORS, leafPath, storyLeaves } from "../brand/artichoke";
import { useSvgId } from "../brand/useSvgId";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { getCopy } from "../../i18n/kitchen";
import "./howICook.css";

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

/* where the four floating labels sit, in drawing units */
const TAG_POSITIONS = [
  [-300, -400],
  [300, -400],
  [-310, -150],
  [310, -150],
];
const VIEW = { x: -420, y: -470, w: 840, h: 680 };

/*
 * "How I cook": a pinned scroll story in four steps.
 * The artichoke is peeled leaf by leaf, its heart appears and slides
 * into a React pan. Scroll position drives everything; with reduced
 * motion it becomes a plain list with the finished heart.
 */
const HowICook = ({ locale = "en" }) => {
  const t = getCopy(locale).how;
  const id = useSvgId("st");
  const leaves = useMemo(() => storyLeaves(), []);
  const reduced = usePrefersReducedMotion();
  const [step, setStep] = useState(0);

  const sectionRef = useRef(null);
  const leafRefs = useRef([]);
  const tagRefs = useRef([]);
  const plantRef = useRef(null);
  const stemRef = useRef(null);
  const heartRef = useRef(null);
  const panRef = useRef(null);
  const codeRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    if (reduced) return undefined;
    let ticking = false;

    const frame = () => {
      ticking = false;
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const q = clamp(-rect.top / (section.offsetHeight - window.innerHeight));

      barRef.current.style.transform = `scaleX(${q})`;
      setStep(Math.min(3, Math.floor(q * 4.0001)));

      /* peel: outer rows first, each leaf falls away to its side */
      leaves.forEach((leaf, i) => {
        const node = leafRefs.current[i];
        if (!node) return;
        const start = 0.2 + (leaf.r / 7) * 0.26;
        const k = clamp((q - start) / 0.08);
        const dir = leaf.u === 0 ? (leaf.r % 2 ? 1 : -1) : Math.sign(leaf.u);
        const x = leaf.x + dir * (120 + Math.abs(leaf.u) * 260) * k;
        const y = leaf.y + 260 * k * k;
        node.setAttribute("transform", `translate(${x} ${y}) rotate(${leaf.a + dir * 80 * k})`);
        node.style.opacity = 1 - k;
      });

      const tagsIn = clamp((q - 0.24) / 0.05) * (1 - clamp((q - 0.42) / 0.05));
      tagRefs.current.forEach((node, i) => {
        if (node) node.style.opacity = clamp(tagsIn * 1.2 - i * 0.08);
      });

      const heartIn = clamp((q - 0.48) / 0.1);
      const panIn = clamp((q - 0.74) / 0.1);
      heartRef.current.setAttribute("opacity", heartIn);
      heartRef.current.setAttribute("transform", `translate(0 -60) scale(${0.6 + heartIn * 0.6 - panIn * 0.4})`);
      plantRef.current.style.opacity = 1 - clamp((q - 0.56) / 0.05);
      stemRef.current.style.opacity = 1 - clamp((q - 0.44) / 0.05);
      panRef.current.setAttribute("transform", `translate(${900 - 900 * panIn} -60)`);
      panRef.current.style.opacity = clamp(panIn * 6);
      codeRef.current.style.opacity = clamp((q - 0.86) / 0.06);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(frame);
      }
    };

    frame();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [leaves, reduced]);

  const fringe = Array.from({ length: 17 }, (_, j) => {
    const x = -80 + j * 10;
    return (
      <path
        key={j}
        d={`M${x} -40 C ${x + 4} -80, ${x - 6} -100, ${x + 2} -130`}
        stroke="#6E3F66"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        opacity={j % 2 ? 1 : 0.5}
      />
    );
  });

  return (
    <section ref={sectionRef} className={`k-story${reduced ? " is-still" : ""}`} id="how" aria-labelledby="how-h">
      <div className="k-wrap k-story__pin">
        <div className="k-story__texts">
          {t.steps.map((item, i) => {
            const Heading = i === 0 ? "h2" : "h3";
            return (
              <div key={item.title} className={`k-story__step${reduced || i === step ? " is-on" : ""}`}>
                <Heading className="k-title" id={i === 0 ? "how-h" : undefined}>
                  {item.title}
                  {i === 0 && <span className="k-sr">{t.titleSr}</span>}
                </Heading>
                <p>{item.text}</p>
              </div>
            );
          })}
        </div>

        <div className="k-story__stage">
          <svg viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`} role="img" aria-label={t.art}>
            <ArtichokeDefs id={id} />
            <g ref={panRef} transform="translate(900 -60)" style={{ opacity: 0 }}>
              <rect x="180" y="-20" width="260" height="40" rx="20" fill="#2F252A" />
              <circle r="220" fill={`url(#${id}-pn)`} />
              <circle r="200" fill="none" stroke="#43363B" strokeWidth="18" />
            </g>
            <g ref={plantRef} style={reduced ? { opacity: 0 } : undefined}>
              <path
                ref={stemRef}
                d="M-18 20 C -16 70, -20 110, -14 140 L 14 140 C 20 110, 16 70, 18 20 Z"
                fill={`url(#${id}-st)`}
              />
              {leaves.map((leaf, i) => (
                <path
                  key={i}
                  ref={(node) => (leafRefs.current[i] = node)}
                  d={leafPath(leaf.w, leaf.h)}
                  fill={`url(#${id}-${leaf.dark ? "lfd" : "lf"})`}
                  stroke={COLORS.outline}
                  strokeOpacity=".35"
                  strokeWidth="1.5"
                  transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.a})`}
                />
              ))}
            </g>
            <g ref={heartRef} opacity={reduced ? 1 : 0} transform="translate(0 -60) scale(.6)">
              {fringe}
              <path
                d="M-140 -40 C -150 40, -70 90, 0 92 C 70 90, 150 40, 140 -40 C 90 -60, -90 -60, -140 -40 Z"
                fill={`url(#${id}-ht)`}
                stroke="#8FA670"
                strokeWidth="4"
              />
              <path d="M-100 -20 C -60 -34, 60 -34, 100 -20" stroke="#B9C48F" strokeWidth="3" fill="none" />
            </g>
          </svg>

          {t.tags.map((label, i) => {
            const [x, y] = TAG_POSITIONS[i];
            return (
              <div
                key={label}
                ref={(node) => (tagRefs.current[i] = node)}
                className="k-story__tag"
                aria-hidden="true"
                style={{
                  left: `${((x - VIEW.x) / VIEW.w) * 100}%`,
                  top: `${((y - VIEW.y) / VIEW.h) * 100}%`,
                }}
              >
                <svg width="14" height="26" viewBox="-60 -205 120 210">
                  <path d={leafPath(55, 200)} fill={COLORS.leaf[2]} />
                </svg>
                <span className="k-lab">{label}</span>
              </div>
            );
          })}

          <div ref={codeRef} className="k-story__code" aria-hidden="true">
            <span>&lt;Heart insight={"{core}"} /&gt;</span>
            <span>export default Shop</span>
            <span>aria-live=&quot;polite&quot;</span>
          </div>
        </div>

        <div className="k-story__bar" aria-hidden="true">
          <i ref={barRef} />
        </div>
      </div>
    </section>
  );
};

HowICook.propTypes = { locale: PropTypes.oneOf(["en", "de"]) };

export default HowICook;
