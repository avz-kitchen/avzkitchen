import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import ArtichokeMark from "../brand/ArtichokeMark";
import { getLocalizedPath } from "../../i18n/content";
import { getCopy } from "../../i18n/kitchen";
import "./homePoster.css";

/*
 * Homepage hero, "living poster" (canvas H2): the whole hero is a plum
 * poster. Sun, artichoke, sticker and the giant "avz kitchen." follow the
 * pointer; as you scroll they fly apart and the second line comes in.
 * Transform/opacity only, driven by --mx, --my, --p. On phones and for
 * reduced motion nothing moves and the second line simply sits below.
 */
const PIECES = {
  sun: { d: -26, f: [620, -420, 0, 0.3] },
  choke: { d: 18, f: [-760, 260, -30, -0.2] },
  sticker: { d: 34, f: [300, 420, 160, 0] },
  ring: { d: -14, f: [-420, -360, 0, 0.5] },
  word: { d: -10, f: [-120, 420, 0, 0] },
};

const vars = ({ d, f }) => ({ "--d": d, "--fx": f[0], "--fy": f[1], "--fr": f[2], "--fs": f[3] });

const HomePoster = ({ locale = "en" }) => {
  const t = getCopy(locale).hero;
  const home = getLocalizedPath("/", locale);
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 760px)");
    if (!root) return undefined;
    let frame = 0;
    let mx = 0;
    let my = 0;
    const paint = () => {
      frame = 0;
      if (still.matches) {
        root.classList.add("is-still");
        return;
      }
      root.classList.remove("is-still");
      const p = Math.min(1, Math.max(0, -root.getBoundingClientRect().top / 700));
      root.style.setProperty("--mx", mx.toFixed(3));
      root.style.setProperty("--my", my.toFixed(3));
      root.style.setProperty("--p", p.toFixed(3));
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onMove = (event) => {
      mx = (event.clientX / window.innerWidth - 0.5) * 2;
      my = (event.clientY / window.innerHeight - 0.5) * 2;
      request();
    };
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    still.addEventListener("change", request);
    request();
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("pointermove", onMove);
      still.removeEventListener("change", request);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="k-hp k-dark" ref={ref} aria-labelledby="home-h1">
      <div className="k-hp__poster">
        <h1 className="k-sr" id="home-h1">
          {t.h1}
        </h1>
        <p className="k-hp__corner k-hp__fade">{t.role}</p>
        <p className="k-hp__corner k-hp__corner--right k-hp__fade">{t.meta.join(" · ")}</p>
        <div className="k-hp__piece k-hp__sun" style={vars(PIECES.sun)} />
        <div className="k-hp__piece k-hp__ring" style={vars(PIECES.ring)} />
        <div className="k-hp__piece k-hp__choke" style={vars(PIECES.choke)}>
          <ArtichokeMark />
        </div>
        <Link to={`${home}#contact`} className="k-hp__piece k-hp__sticker" style={vars(PIECES.sticker)}>
          {t.cta} <span aria-hidden="true">→</span>
        </Link>
        <p className="k-hp__piece k-hp__word" style={vars(PIECES.word)} aria-hidden="true">
          avz kitchen<span>.</span>
        </p>
        <p className="k-hp__intro k-hp__fade">{t.intro}</p>
        <div className="k-hp__out">
          <p className="k-hp__name">{t.name}</p>
          <p className="k-hp__line">{t.introMute}</p>
          <div className="k-hp__acts">
            <Link to={`${home}#work`} className="k-btn k-btn--fill k-btn--big">
              {t.seeWork} <span aria-hidden="true">↓</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

HomePoster.propTypes = { locale: PropTypes.oneOf(["en", "de"]) };

export default HomePoster;
