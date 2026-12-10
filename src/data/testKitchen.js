/*
 * Test kitchen: self-initiated experiments (AI-assisted design and build).
 * The first entry with featured: true opens the page as a "recipe".
 * Values in [brackets] are placeholders for AV's own words.
 * status: "live" (links out) or "simmering" (in progress, no link yet).
 */
export const experiments = [
  {
    slug: "winter-layers",
    name: "artichoke.bite",
    issue: "Lookbook · Vol. 01 · Kept close in the cold",
    date: "2026-12",
    url: "/bite-vol1/winter-layers.html",
    image: "/test-kitchen/winter-layers-1280.webp",
    imageSmall: "/test-kitchen/winter-layers-640.webp",
    imageAlt: "artichoke.bite Vol. 01 cover: a baby in a striped wool body, held by a hand, beside the headline Kept close in the cold",
    status: "live",
    featured: true,
    pantry: ["My own product photos", "AI for the build", "AI for the materials"],
    recipe: {
      craving: "A lookbook for a sustainable children's brand: a digital magazine that can be built in Shopify.",
      method: "I shot the product photos myself, then built the site and made the materials with AI.",
      taste: "How to showcase a sustainable brand.",
    },
  },
  {
    slug: "experiment-2",
    name: "[Second experiment]",
    issue: "[One line on what it is]",
    date: "",
    url: null,
    status: "simmering",
    pantry: ["[Tool]", "[Tool]"],
  },
];

export const getFeaturedExperiment = () => experiments.find((item) => item.featured) || experiments[0];
