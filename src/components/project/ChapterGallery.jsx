import PropTypes from "prop-types";

/*
 * Small swipeable row of images inside a chapter (e.g. social posts).
 * CSS scroll-snap only, no JS: lazy images, keyboard-scrollable list.
 */
const ChapterGallery = ({ gallery, locale = "en" }) => {
  const label = (locale === "de" && gallery.labelDe) || gallery.label;
  return (
    <figure className="k-gallery">
      <ul className="k-gallery__row" tabIndex={0} aria-label={label}>
        {gallery.items.map((item) => (
          <li key={item.src}>
            <img src={item.src} alt={item.alt} width="373" height="466" loading="lazy" decoding="async" />
          </li>
        ))}
      </ul>
      {label && <figcaption className="k-lab k-mute">{label}</figcaption>}
    </figure>
  );
};

ChapterGallery.propTypes = {
  gallery: PropTypes.shape({
    label: PropTypes.string,
    labelDe: PropTypes.string,
    items: PropTypes.arrayOf(PropTypes.shape({ src: PropTypes.string, alt: PropTypes.string })).isRequired,
  }).isRequired,
  locale: PropTypes.oneOf(["en", "de"]),
};

export default ChapterGallery;
