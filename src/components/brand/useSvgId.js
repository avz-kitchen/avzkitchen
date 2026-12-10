import { useId } from "react";

/* React ids contain colons, which break url(#id) references in SVG. */
export const useSvgId = (prefix = "a") => `${prefix}${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
