import { useRef, useState } from "react";
import PropTypes from "prop-types";
import Artichoke from "../brand/Artichoke";
import { getCopy } from "../../i18n/kitchen";
import "./howICook.css";

/*
 * How I cook, no cards: three giant words are the tabs. Hovering a word
 * previews its stage; tapping or swiping the artichoke goes to the next
 * step. The step text sits right under the drawing (AV).
 * "arrived" is false while the hero artichoke is still flying in.
 */
const HowICook = ({ locale = "en", artRef, arrived = true }) => {
  const t = getCopy(locale).how;
  const [cur, setCur] = useState(0);
  const [preview, setPreview] = useState(null);
  const startX = useRef(null);
  const tabs = useRef([]);
  const step = t.steps[cur];

  const go = (i, focus = false) => {
    const next = (i + 3) % 3;
    setCur(next);
    if (focus) tabs.current[next].focus();
  };

  const onKeyDown = (event) => {
    const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (keys[event.key]) {
      event.preventDefault();
      go(cur + keys[event.key], true);
    }
  };

  const onPointerUp = (event) => {
    if (startX.current === null) return;
    const dx = event.clientX - startX.current;
    startX.current = null;
    go(Math.abs(dx) > 50 ? cur + (dx < 0 ? 1 : -1) : cur + 1);
  };

  const stage = arrived ? (preview ?? cur) + 1 : 0;

  return (
    <section className="k-wrap k-sec k-how" id="how-i-cook" aria-labelledby="how-h">
      <div className="k-how__hd">
        <h2 className="k-title" id="how-h">
          {t.title}
          <span className="k-sr">{t.titleSr}</span>
        </h2>
        <p className="k-mute">{t.intro}</p>
      </div>

      <div className="k-how__words" role="tablist" aria-label={t.stepsLabel} onKeyDown={onKeyDown}>
        {t.steps.map((item, i) => (
          <button
            key={item.word}
            ref={(node) => (tabs.current[i] = node)}
            type="button"
            role="tab"
            id={`how-tab-${i}`}
            aria-selected={i === cur}
            aria-controls="how-panel"
            tabIndex={i === cur ? 0 : -1}
            onClick={() => go(i)}
            onMouseEnter={() => setPreview(i)}
            onMouseLeave={() => setPreview(null)}
          >
            <b>{item.word}.</b>
            <small>{item.rest}</small>
          </button>
        ))}
      </div>

      <div className="k-how__right">
        <div
          className="k-how__art"
          role="button"
          tabIndex={0}
          aria-label={t.art}
          onPointerDown={(event) => (startX.current = event.clientX)}
          onPointerUp={onPointerUp}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              go(cur + 1);
            }
          }}
        >
          <Artichoke ref={artRef} stage={stage} />
        </div>
        <p className="k-how__hint" aria-hidden="true">
          <span className="k-how__dots">
            {t.steps.map((item, i) => (
              <i key={item.word} className={i === cur ? "is-on" : undefined} />
            ))}
          </span>
          {t.hint}
        </p>
        <div className="k-how__text" id="how-panel" role="tabpanel" aria-labelledby={`how-tab-${cur}`} aria-live="polite">
          <h3>{step.title}</h3>
          <p>{step.text}</p>
          <dl>
            <div>
              <dt>{t.bringLabel}</dt>
              <dd>{step.bring}</dd>
            </div>
            <div>
              <dt>{t.getLabel}</dt>
              <dd>{step.get}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
};

HowICook.propTypes = {
  locale: PropTypes.oneOf(["en", "de"]),
  /* the homepage flies the hero artichoke onto this one */
  artRef: PropTypes.shape({ current: PropTypes.any }),
  arrived: PropTypes.bool,
};

export default HowICook;
