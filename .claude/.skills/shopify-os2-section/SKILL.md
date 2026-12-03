---
name: shopify-os2-section
description: Creates modular Shopify Online Store 2.0 Liquid sections and blocks with Theme Editor schema, scoped styles, and lightweight vanilla JavaScript. Use when building reusable storefront components such as layering lookbooks, ingredient/ritual splits, or annotated flatlay canvases.
---

# Shopify OS 2.0 Section Workflow

1. Output a self-contained `.liquid` section with semantic, prefixed classes (e.g., `.ab-section`) to prevent theme CSS collisions.
2. Write clean vanilla JS with no external dependencies, proper `aria-*` attributes, and reduced-motion respect.
3. Include a complete `{% schema %}` block with settings and blocks for headings, images, rich text, product/collection pickers, and outbound links.
4. Keep markup lean and mobile-first for fast storefront performance.