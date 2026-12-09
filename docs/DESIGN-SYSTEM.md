# AVZ kitchen design system

One palette, one typeface, one of each component. Tokens live in
`src/styles/tokens.css`, shared components in `src/styles/base.css`
and `src/components/layout/PageHero.jsx`. Every token and component is
rendered live on **/styleguide** (not linked, not indexed).

## Rules

1. **Never hard-code a value a token covers.** Colours, type sizes,
   weights, spacing and radius come from `--k-*` tokens.
2. **One hero per page, always `PageHero`** (the homepage cover is the
   only exception). The order is fixed:
   bar (back link + label) → eyebrow → display title → note → intro → children.
3. **The display title pairs two weights**: a light lead-in (200) and a heavy
   subject (600), like "avz **kitchen**", "all **dishes**",
   "kitchen table **UX audit**", "let's **cook**". A dish shows only its
   name as the subject.
4. **Section titles (h2) are light, lowercase, `k-title`.** No icons beside
   them; the artichoke appears only in the hero cover and the "how I cook"
   scroll story, where it moves.
5. **Actions:** filled pill = the one main action in view; outline pill = a
   second action; text link with an arrow = everything else; small caps
   label link = back links.
6. **One card:** 4:5 image, name, one line (`DishCard`).
7. **Accent:** wine on cream, ember on plum. One accent per view.
8. **Labels** (`k-lab`) are the only uppercase text.
9. **Motion** uses transform and opacity only and stops under
   `prefers-reduced-motion`. No animation in navigation.

## Tokens

| Group | Tokens |
|---|---|
| Colour | `--k-bg` cream, `--k-ink` plum-charcoal, `--k-mute`, `--k-wine`, `--k-ember`, `--k-leaf` (artichoke only), `--k-soft`, `--k-box`, `--k-line` |
| Type size | `--k-display` hero, `--k-title` h2, `--k-lead` intro, `--k-h3` card name, `--k-body`, `--k-small`, `--k-label` |
| Weight | `--k-light` 200, `--k-regular` 400, `--k-heavy` 600 (body text is 300) |
| Space | `--k-s1` 4px … `--k-s7` section padding; `--k-hero-top` for hero top space |
| Shape | `--k-radius` 20px for images and boxes, `--k-pill` for buttons |

## PageHero

```jsx
<PageHero
  id="svc"
  back={{ to: "/", label: "Back to the kitchen" }}
  aside="Case study"
  eyebrow={["UX audit", "conversion", "accessibility"]}
  lead="kitchen table"
  subject="UX audit"
  srTitle="Optional full heading for screen readers and search"
  note="Fixed fee. No surprises."
  intro="First sentence."
  introMute="Second, quieter sentence."
>
  {/* optional: facts, filters, actions (.k-hero__acts) */}
</PageHero>
```

## Still to move onto the system

The legacy pages (bio, service landing pages, quick audit, resume, legal,
privacy) still use the old SCSS. Component CSS files still hold some
hard-coded sizes; replace them with tokens whenever a file is touched.
