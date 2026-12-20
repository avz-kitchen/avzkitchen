import { forwardRef } from "react";
import PropTypes from "prop-types";
import { WORD_AVZ, WORD_KITCHEN, WORDMARK_HEAD } from "./wordmark";

/* "AVZ" and "KITCHEN" from AV's wordmark, for the homepage hero.
   Decorative: the hero's h1 carries the words for screen readers. */
const svgProps = { "aria-hidden": "true", focusable: "false" };

export const WordAvz = ({ className = "" }) => (
  <svg className={className} viewBox={WORD_AVZ.viewBox} {...svgProps}>
    <path fill="currentColor" fillRule="evenodd" d={WORD_AVZ.d} />
  </svg>
);

/* With headRef, the artichoke head is its own path, so the page can
   hide it while a copy travels down the page. */
export const WordKitchen = forwardRef(({ className = "", split = false }, headRef) => (
  <svg className={className} viewBox={WORD_KITCHEN.viewBox} {...svgProps}>
    {split ? (
      <>
        <path fill="currentColor" fillRule="evenodd" d={WORD_KITCHEN.letters} />
        <path ref={headRef} fill="currentColor" fillRule="evenodd" d={WORD_KITCHEN.head} />
      </>
    ) : (
      <path fill="currentColor" fillRule="evenodd" d={WORD_KITCHEN.d} />
    )}
  </svg>
));
WordKitchen.displayName = "WordKitchen";

/* the artichoke head alone: the travelling copy */
export const WordmarkHead = forwardRef(({ className = "", style }, ref) => (
  <svg ref={ref} className={className} style={style} viewBox={WORDMARK_HEAD.viewBox} {...svgProps}>
    <path fill="currentColor" fillRule="evenodd" d={WORDMARK_HEAD.d} />
  </svg>
));
WordmarkHead.displayName = "WordmarkHead";

WordAvz.propTypes = { className: PropTypes.string };
WordKitchen.propTypes = { className: PropTypes.string, split: PropTypes.bool };
WordmarkHead.propTypes = { className: PropTypes.string, style: PropTypes.object };
