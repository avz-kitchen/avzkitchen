import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getCopy, fill } from '../src/i18n/kitchen.js';
import { getLegal } from '../src/i18n/legal.js';
import { LANDING_SLUGS, getLandingPage } from '../src/data/landingPages.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE = 'https://avzkitchen.com';
const esc = (value) => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const distDir = path.resolve(__dirname, '../dist');
const projects = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../src/data/data.json'), 'utf8')).portfolio;
const toSlug = (title) => title.trim().replace(/\s+/g, '-').toLowerCase();

const staticRoutes = [
  '/',
  '/impressum',
  '/privacy',
  '/de/impressum',
  '/de/privacy',
  '/work',
  '/about',
  '/services',
  '/contact',
  '/de',
  '/de/work',
  '/de/about',
  '/de/services',
  '/de/contact',
  '/test-kitchen',
  '/de/test-kitchen',
  '/services/quick-ux-audit',
  '/services/amazon',
  '/services/shopify-ux-design',
  '/services/shopify-ux-audit',
  '/services/accessibility-audit',
  '/services/landing-page-design',
  '/de/services/quick-ux-audit',
  '/de/services/amazon',
  '/de/services/shopify-ux-design',
  '/de/services/shopify-ux-audit',
  '/de/services/accessibility-audit',
  '/de/services/landing-page-design',
  '/resume',
  '/de/resume',
  '/productdesign',
  '/de/productdesign'
];

/* one prerendered page per case study, so each has its own title and description */
const projectMeta = Object.fromEntries(
  projects.map((project) => [
    `/work/${project.slug || toSlug(project.title)}`,
    {
      title: fill(getCopy('en').seo.dish, { title: project.title, subtitle: project.subtitle }),
      description: (project.shortDesc || project.desc || '').slice(0, 160),
    },
  ])
);

/* niche landing pages (data/landingPages.js), English and German */
const landingMeta = Object.fromEntries(
  LANDING_SLUGS.flatMap((slug) =>
    ['en', 'de'].map((locale) => [
      `${locale === 'de' ? '/de' : ''}/services/${slug}`,
      getLandingPage(slug, locale).seo,
    ])
  )
);

const routes = [...staticRoutes, ...Object.keys(projectMeta), ...Object.keys(landingMeta)];

const legalMeta = (locale, kind) => {
  const { seoTitle, seoDescription } = getLegal(locale)[kind];
  return { title: seoTitle, description: seoDescription };
};

const routeMeta = {
  '/resume': legalMeta('en', 'cv'),
  '/de/resume': legalMeta('de', 'cv'),
  '/productdesign': {
    title: 'Product design slides | Angelica Valenzuela',
    description: 'Product design portfolio slides by Angelica Valenzuela, freelance UX designer and React developer based in Germany.',
  },
  '/de/productdesign': {
    title: 'Produktdesign-Folien | Angelica Valenzuela',
    description: 'Produktdesign-Portfolio von Angelica Valenzuela, freiberufliche UX-Designerin und React-Entwicklerin in Deutschland.',
  },
  '/impressum': legalMeta('en', 'impressum'),
  '/privacy': legalMeta('en', 'privacy'),
  '/de/impressum': legalMeta('de', 'impressum'),
  '/de/privacy': legalMeta('de', 'privacy'),
  '/': {
    ...getCopy('en').seo.home,
    heading: 'AVZ Kitchen',
    intro: 'Sustainable UX/UI design, Shopify storefronts, and brand experiences for eco-conscious businesses.'
  },
  '/work': {
    ...getCopy('en').seo.dishes,
    heading: 'Portfolio',
    intro: 'Selected work across sustainable UX/UI design, ecommerce experiences, and customer-focused digital product design.'
  },
  '/about': {
    ...getCopy('en').bio.seo,
    heading: 'About Angelica Valenzuela',
    intro: 'I combine strategy, design, and code to create digital experiences that feel clear, intuitive, and memorable.'
  },
  '/services': {
    ...getCopy('en').seo.services,
    heading: 'Services',
    intro: 'Design and development support for sustainable ecommerce growth, conversion-focused storefronts, and digital clarity.'
  },
  '/contact': {
    title: 'Contact | Angelica Valenzuela, UX designer & React developer',
    description: 'Tell me about your website, shop, app or freelance role. The first call is free and takes 30 minutes.',
    heading: 'Contact',
    intro: 'Share your goals and I’ll help shape a thoughtful, conversion-focused digital experience.'
  },
  '/de': {
    ...getCopy('de').seo.home,
    heading: 'AVZ Kitchen',
    intro: 'Nachhaltiges UX/UI-Design, Shopify-Storefronts und digitale Erlebnisse für ökologische Marken.'
  },
  '/de/work': {
    ...getCopy('de').seo.dishes,
    heading: 'Portfolio',
    intro: 'Ausgewählte Arbeiten im Bereich nachhaltiges UX/UI-Design und konversionsstarkes E-Commerce.'
  },
  '/de/about': {
    ...getCopy('de').bio.seo,
    heading: 'Über Angelica Valenzuela',
    intro: 'Ich kombiniere Strategie, Design und Code, um digitale Erlebnisse zu schaffen, die klar, intuitiv und einprägsam sind.'
  },
  '/de/services': {
    ...getCopy('de').seo.services,
    heading: 'Leistungen',
    intro: 'Design- und Entwicklungsunterstützung für nachhaltiges Wachstum, konversionsstarke Storefronts und digitale Klarheit.'
  },
  '/de/contact': {
    title: 'Kontakt | Angelica Valenzuela, UX-Designerin & React-Entwicklerin',
    description: 'Erzähl mir von deiner Website, deinem Shop, deiner App oder deiner Freelance-Rolle. Das erste Gespräch ist kostenlos und dauert 30 Minuten.',
    heading: 'Kontakt',
    intro: 'Teile deine Ziele und ich helfe dir, ein durchdachtes, konversionsstarkes digitales Erlebnis zu gestalten.'
  },
  '/test-kitchen': {
    ...getCopy('en').seo.testKitchen,
    image: '/test-kitchen/winter-layers-og.jpg',
    heading: 'Test kitchen',
    intro: 'Self-initiated AI experiments: websites designed and built with AI tools.'
  },
  '/de/test-kitchen': {
    ...getCopy('de').seo.testKitchen,
    image: '/test-kitchen/winter-layers-og.jpg',
    heading: 'Testküche',
    intro: 'Eigene KI-Experimente: Websites, mit KI-Tools gestaltet und gebaut.'
  },
  '/services/quick-ux-audit': {
    title: 'Quick UX Audit | AVZ Kitchen',
    description: 'Free quick UX audit for ecommerce brands needing better conversion, accessibility, and customer journey clarity.',
    heading: 'Quick UX Audit',
    intro: 'A first-pass review of the biggest friction points in your customer journey and most valuable conversion opportunities.'
  },
  '/services/amazon': {
    title: 'Amazon Storefront Design | AVZ Kitchen',
    description: 'Custom Amazon storefront and A+ content design for sustainable, eco-conscious brands selling on Amazon.de and European marketplaces.',
    heading: 'Amazon Storefront Design',
    intro: 'Clear product storytelling, stronger trust, and conversion-focused storefront layouts for Amazon and European channels.'
  },
  '/services/shopify-ux-design': {
    title: 'Shopify UX Design | AVZ Kitchen',
    description: 'Shopify UX design and ecommerce experiences for sustainable brands needing better conversion and clearer shopping journeys.',
    heading: 'Shopify UX Design',
    intro: 'Thoughtful storefront design with cleaner journeys, stronger trust signals, and a clearer path to conversion.'
  },
  '/services/shopify-ux-audit': {
    title: 'Shopify UX Audit | AVZ Kitchen',
    description: 'Shopify UX audit for conversion improvements, friction reduction, and a stronger customer journey across your storefront.',
    heading: 'Shopify UX Audit',
    intro: 'Identify the friction points in your purchase flow and turn them into measurable improvements.'
  },
  '/services/accessibility-audit': {
    title: 'Accessibility Audit | AVZ Kitchen',
    description: 'Accessibility audits for clearer, more usable digital experiences that improve trust, compliance, and customer inclusion.',
    heading: 'Accessibility Audit',
    intro: 'A focused review of keyboard flows, content clarity, and user experience fundamentals for more inclusive design.'
  },
  '/services/landing-page-design': {
    title: 'Landing Page Design | AVZ Kitchen',
    description: 'Landing page design focused on clarity, focus, and conversion for ecommerce, services, and sustainable digital brands.',
    heading: 'Landing Page Design',
    intro: 'Strong messaging, a clearer customer journey, and strategic structure to guide users to the next action.'
  }
};

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

/* the untouched Vite build output, read once before any page overwrites it */
const shell = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

function renderRoute(route) {
  const basePath = route === '/' ? '/' : route.replace(/\/$/, '');
  const outputPath = route === '/' ? path.join(distDir, 'index.html') : path.join(distDir, basePath, 'index.html');
  const dir = path.dirname(outputPath);
  ensureDir(dir);

  const meta = routeMeta[route] || projectMeta[route] || landingMeta[route] || routeMeta['/'];
  const { title, description } = meta;

  const withTitle = shell.replace(/<title>.*?<\/title>/i, `<title>${esc(title)}</title>`);
  const withMeta = withTitle.replace(
    /<meta name="description" content="[^"]*"\s*\/>/i,
    `<meta name="description" content="${esc(description)}" />`
  );

  /* social previews and language alternates in the static HTML, because
     LinkedIn, Slack and other crawlers don't run JavaScript */
  const url = `${SITE}${basePath === '/' ? '' : basePath}`;
  const isDe = basePath === '/de' || basePath.startsWith('/de/');
  const enPath = isDe ? basePath.replace(/^\/de/, '') || '/' : basePath;
  const dePath = enPath === '/' ? '/de' : `/de${enPath}`;
  const image = `${SITE}${meta.image || '/og.jpg'}`;
  const head = [
    '<meta name="robots" content="index, follow" />',
    `<link rel="canonical" href="${url}" />`,
    ...(enPath.startsWith('/work/')
      ? []
      : [
          `<link rel="alternate" hreflang="en" href="${SITE}${enPath === '/' ? '' : enPath}" />`,
          `<link rel="alternate" hreflang="de" href="${SITE}${dePath}" />`,
          `<link rel="alternate" hreflang="x-default" href="${SITE}${enPath === '/' ? '' : enPath}" />`,
        ]),
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="AVZ kitchen" />',
    `<meta property="og:locale" content="${isDe ? 'de_DE' : 'en_GB'}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ];
  const withCanonical = withMeta
    .replace(/<html lang="[^"]*">/i, `<html lang="${isDe ? 'de' : 'en'}">`)
    .replace(/<head>/i, `<head>\n    ${head.join('\n    ')}`);

  fs.writeFileSync(outputPath, withCanonical, 'utf8');
  console.log(`Prerendered ${route} -> ${outputPath}`);
}

for (const route of routes) {
  renderRoute(route);
}

console.log('Static prerender complete');
