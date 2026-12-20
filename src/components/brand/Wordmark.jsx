import PropTypes from "prop-types";
import { WORDMARK_STACKED, WORDMARK_WIDE } from "./wordmark";

/* The AVZ KITCHEN wordmark. "wide" is one line (header, footer),
   "stacked" puts AVZ above KITCHEN. Decorative by default; pass a
   title when the logo is the only name for a link or image. */
const Wordmark = ({ className = "", variant = "wide", title }) => {
  const mark = variant === "stacked" ? WORDMARK_STACKED : WORDMARK_WIDE;
  return (
    <svg
      className={className}
      viewBox={mark.viewBox}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : "true"}
      focusable="false"
    >
      <path fill="currentColor" fillRule="evenodd" d={mark.d} />
    </svg>
  );
};

Wordmark.propTypes = {
  className: PropTypes.string,
  variant: PropTypes.oneOf(["wide", "stacked"]),
  title: PropTypes.string,
};

export default Wordmark;
