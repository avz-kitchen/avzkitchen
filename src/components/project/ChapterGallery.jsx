import { useEffect, useRef } from "react";
import PropTypes from "prop-types";

/*
 * Small swipeable row of social posts inside a chapter.
 * CSS scroll-snap; reels are silent loops that only load and play while
 * on screen, and never autoplay with reduced motion (poster shown instead).
 */
const ChapterGallery = ({ gallery, locale = "en" }) => {
  const rowRef = useRef(null);
  const label = (locale === "de" && gallery.labelDe) || gallery.label;
  const note = (locale === "de" && gallery.noteDe) || gallery.note;

  useEffect(() => {
    const row = rowRef.current;
    if (!row || !("IntersectionObserver" in window)) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) {
            target.muted = true;
            target.play().catch(() => {});
          } else {
            target.pause();
          }
        });
      },
      { threshold: 0.5 }
    );
    row.querySelectorAll("video").forEach((video) => observer.observe(video));
    return () => observer.disconnect();
  }, []);

  return (
    <figure className={`k-gallery${gallery.wide ? " k-gallery--wide" : ""}`} style={gallery.aspect ? { "--k-gallery-ratio": gallery.aspect } : undefined}>
      <ul className="k-gallery__row" ref={rowRef} tabIndex={0} aria-label={label}>
        {gallery.items.map((item) => (
          <li key={item.video || item.src}>
            {item.video ? (
              <video
                src={item.video}
                poster={item.src}
                aria-label={item.alt}
                width="360"
                height="450"
                muted
                loop
                playsInline
                preload="none"
              />
            ) : (
              <img src={item.src} alt={item.alt} width="480" height="600" loading="lazy" decoding="async" />
            )}
          </li>
        ))}
      </ul>
      {(label || note) && (
        <figcaption>
          {label && <span className="k-lab k-mute">{label}</span>}
          {note && <span className="k-gallery__note k-mute">{note}</span>}
        </figcaption>
      )}
    </figure>
  );
};

ChapterGallery.propTypes = {
  gallery: PropTypes.shape({
    label: PropTypes.string,
    labelDe: PropTypes.string,
    note: PropTypes.string,
    aspect: PropTypes.string,
    wide: PropTypes.bool,
    noteDe: PropTypes.string,
    items: PropTypes.arrayOf(
      PropTypes.shape({ src: PropTypes.string, video: PropTypes.string, alt: PropTypes.string })
    ).isRequired,
  }).isRequired,
  locale: PropTypes.oneOf(["en", "de"]),
};

export default ChapterGallery;
