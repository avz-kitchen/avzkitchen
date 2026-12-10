import { useEffect, useState } from "react";

/* the id of the section currently in the middle of the screen */
export const useActiveSection = (ids, rootMargin = "-45% 0px -50% 0px") => {
  const [active, setActive] = useState(null);
  const key = ids.join(",");

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin }
    );
    key.split(",").forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, [key, rootMargin]);

  return active;
};
