/*
 * Test kitchen: self-initiated experiments (AI-assisted design and build).
 * The first entry with featured: true opens the page as a "recipe".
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
    pantry: ["My own product photos", "AI for the build", "AI for the materials"],
    recipe: {
      craving: "A lookbook for a sustainable children's brand: a digital magazine that can be built in Shopify.",
      method: "I shot the product photos myself, then built the site and made the materials with AI.",
      taste: "How to showcase a sustainable brand.",
    },
  },
  {
    slug: "sardines",
    name: "Sardines",
    issue: "Landing page · Peeling back the layers of a tin",
    date: "2026-12",
    url: "/sardines/",
    image: "/test-kitchen/sardines-1280.webp",
    imageSmall: "/test-kitchen/sardines-640.webp",
    imageAlt: "Sardines landing page: the word Sardines in a large plum serif above an open tin of sardines",
    status: "live",
    pantry: ["AI for the 3D tin", "WebGL", "AI for the build"],
    recipe: {
      craving: "A landing page for tinned sardines, with a 3D tin you open as you scroll.",
      method: "I experimented with 3D and AI to make the tin, then built the page around it.",
      taste: "How far AI can take 3D on a light, fast landing page.",
    },
  },
  {
    slug: "halm",
    name: "Halm",
    issue: "Lupin roastery · Testing vector graphics",
    date: "2026-12",
    url: "/halm/",
    image: "/test-kitchen/halm-1280.webp",
    imageSmall: "/test-kitchen/halm-640.webp",
    imageAlt: "Halm lupin roastery page: the headline Lupin roast est. 2026 on dark brown with a round badge",
    status: "live",
    featured: true,
    pantry: ["Vector graphics (SVG)", "AI for the build", "Shopify-ready cart"],
    recipe: {
      craving: "A shop page for a caffeine-free lupin coffee roastery, ready for Shopify.",
      method: "I tested vector graphics: the coffee pouches, the brewing steps and the badge are drawn as SVG.",
    },
  },
];

export const getFeaturedExperiment = () => experiments.find((item) => item.featured) || experiments[0];
