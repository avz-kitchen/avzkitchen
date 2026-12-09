import PropTypes from "prop-types";
import { Link } from "react-router-dom";

/*
 * The one hero for every page except the homepage cover.
 * Order is fixed: bar (back link + label) → eyebrow → display title →
 * note → intro → children (facts, filters, actions).
 * The display title pairs a light lead-in with a heavy subject word,
 * the same pairing as "avz kitchen" on the homepage.
 */
const PageHero = ({ id, back, aside, eyebrow, lead, subject, srTitle, note, intro, introMute, dark, className, children }) => {
  const headingId = `${id}-h1`;
  return (
    <section className={["k-wrap", "k-hero", dark && "k-dark", className].filter(Boolean).join(" ")} id={id} aria-labelledby={headingId}>
      {(back || aside) && (
        <div className="k-hero__bar">
          {back ? (
            <Link className="k-lab k-link" to={back.to}>
              <span aria-hidden="true">←</span> {back.label}
            </Link>
          ) : (
            <span />
          )}
          {aside && <span className="k-lab k-mute">{aside}</span>}
        </div>
      )}
      {eyebrow?.length > 0 && <p className="k-hero__eyebrow k-lab k-mute">{eyebrow.join(" · ")}</p>}
      <h1 className="k-display" id={headingId}>
        {srTitle && <span className="k-sr">{srTitle}</span>}
        <span aria-hidden={srTitle ? "true" : undefined}>
          {lead && <span className="k-display__lead">{lead} </span>}
          <span className="k-display__subject">{subject}</span>
        </span>
      </h1>
      {note && <p className="k-hero__note k-accent">{note}</p>}
      {intro && (
        <p className="k-hero__intro">
          {intro} {introMute && <span className="k-mute">{introMute}</span>}
        </p>
      )}
      {children}
    </section>
  );
};

PageHero.propTypes = {
  id: PropTypes.string.isRequired,
  back: PropTypes.shape({ to: PropTypes.string.isRequired, label: PropTypes.string.isRequired }),
  aside: PropTypes.string,
  eyebrow: PropTypes.arrayOf(PropTypes.string),
  lead: PropTypes.string,
  subject: PropTypes.string.isRequired,
  /* full, keyword-rich heading for screen readers and search; the display words are then hidden from them */
  srTitle: PropTypes.string,
  note: PropTypes.string,
  intro: PropTypes.string,
  introMute: PropTypes.string,
  dark: PropTypes.bool,
  className: PropTypes.string,
  children: PropTypes.node,
};

export default PageHero;
