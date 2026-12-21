import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

/*
 * A short silent showreel inside a case study chapter.
 * Nothing loads until it is near the screen; it plays only while in view.
 * With reduced motion it never autoplays: the poster shows, with controls.
 */
const ChapterVideo = ({ src, poster, label, width, height }) => {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video || reduced || !("IntersectionObserver" in window)) return undefined;
    /* React does not write the muted attribute into prerendered HTML, and
       iPhones refuse to autoplay a video that is not muted, so set it here */
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute("muted", "");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (video.preload === "none") video.preload = "auto";
          video.play().catch(() => {
            /* autoplay blocked (e.g. Low Power Mode): let people start it */
            video.controls = true;
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      width={width}
      height={height}
      muted
      loop
      playsInline
      preload="none"
      controls={reduced}
      aria-label={label}
    />
  );
};

ChapterVideo.propTypes = {
  src: PropTypes.string.isRequired,
  poster: PropTypes.string,
  label: PropTypes.string.isRequired,
  width: PropTypes.number,
  height: PropTypes.number,
};

export default ChapterVideo;
