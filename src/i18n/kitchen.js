/*
 * Copy for the redesigned pages (homepage, dishes, dish, services, header,
 * footer). English is the source; German falls back to English key by key.
 * German lines are first drafts: please review before launch.
 * Values in [brackets] are placeholders for real content.
 *
 * Voice (see the wording guide): one person talking across a kitchen
 * table. "I", never "we". The reader is "you", their people "your
 * customers" or "your users". Short sentences, concrete things, no
 * buzzwords, no numbers until they are real. At most one kitchen phrase
 * per section, in a title or a button. The main action is always
 * "Let's cook". Display titles are lowercase, everything else is
 * sentence case.
 */
const en = {
  seo: {
    home: {
      title: "Freelance UX designer & React developer | Angelica Valenzuela",
      description: "Freelance UX designer and React developer based in Germany. I design and build websites, Shopify shops and web apps for founders and businesses.",
    },
    dishes: {
      title: "Projects: UX design, Shopify and React case studies | AVZ kitchen",
      description: "Case studies by Angelica Valenzuela: Shopify and Amazon shops, React web apps and accessible app design, for brands like WDR and Partner Tech.",
    },
    services: {
      title: "UX audit for websites, shops and apps | AVZ kitchen",
      description: "A fixed-fee UX audit for your website, Shopify shop or web app, plus e-commerce design, React development and accessibility. Remote, from Germany.",
    },
    dish: "{title}: {subtitle} | Case study by Angelica Valenzuela",
  },
  nav: {
    how: "How I cook",
    dishes: "Dishes",
    services: "Services",
    about: "About",
    cta: "Let's cook",
    menu: "Menu",
    close: "Close",
    home: "AVZ kitchen, home",
    main: "Main",
    mobile: "Main, mobile",
    language: "Deutsch",
    languageShort: "DE",
  },
  hero: {
    h1: "Angelica Valenzuela, UX designer and React developer: websites, shops and web apps for founders and businesses, designed and built from scratch",
    name: "Angelica Valenzuela",
    role: "UX designer & React developer",
    meta: ["Freelance", "Based in Germany", "Remote"],
    metaLabel: "Work details",
    linkedin: "LinkedIn",
    cv: "CV",
    newTab: "(opens in a new tab)",
    intro: "I help founders and businesses turn a full basket of ideas into a website, shop or web app people enjoy using.",
    introMute: "I design it, then I build it. One person, from first sketch to launch.",
    lede: "Peel the layers, find the heart, build it in React.",
    cta: "Let's cook",
  },
  how: {
    title: "how I cook",
    titleSr: ": how I work",
    steps: [
      {
        title: "how I cook",
        text: "Most projects start the same way: a full basket of goals, ideas and pages that half work. I treat it like an artichoke.",
      },
      {
        title: "peel the layers",
        text: "First we talk about your goals, your customers and what you already have. I peel back one layer at a time, until we both see what matters.",
      },
      {
        title: "find the heart",
        text: "In the middle is the one thing your users need most. I shape it into flows and screens you can click through and approve before anything is built.",
      },
      {
        title: "build it in React",
        text: "Then I write the code myself, so nothing gets lost in a handover. What you approve is what goes live: fast, accessible and ready to grow.",
      },
    ],
    tags: ["Your goals", "Your customers", "Your users", "Your brand"],
    art: "An artichoke being peeled, its heart revealed and cooked in a pan",
  },
  dishes: {
    title: "signature dishes",
    titleSr: ": selected work",
    all: "All dishes",
    view: "View dish",
    live: "Live site",
  },
  about: {
    title: ["one kitchen,", "one pair of hands"],
    text: "I'm Angelica. For five years I've designed and built shops, apps and websites, for Partner Tech, LEO and WDR among others. With me, you talk to the person doing the work, from the first question to the last line of code.",
    portraitAlt: "Portrait of Angelica Valenzuela",
    more: "Read my story",
  },
  contact: {
    title: "let's cook",
    titleSr: ": get in touch",
    intro: "Tell me what's on your table: a new idea, a website that doesn't sell, a shop that needs care, or a team that needs an extra pair of hands. The first call is free and takes 30 minutes.",
    legend: "What are we cooking? Pick any that fit.",
    topics: [
      { value: "UX audit", label: "UX audit" },
      { value: "Website", label: "website" },
      { value: "Online shop", label: "online shop" },
      { value: "Web app", label: "web app" },
      { value: "Accessibility", label: "accessibility" },
      { value: "Freelance role / contract", label: "freelance role / contract" },
      { value: "Not sure yet", label: "not sure yet" },
    ],
    name: "Your name",
    business: "Business or product",
    email: "Email",
    website: "Website (if you have one)",
    message: "What should I know first?",
    offer: "Not sure where to start? The Kitchen Table UX Audit is a fixed-price review of your site, shop or app, with a list of what to fix first.",
    send: "Send",
    sending: "Sending…",
    invalid: "Please add your name and a valid email.",
    success: "Thank you. I'll reply within two working days.",
    error: "Something went wrong. Please write to hello@avzkitchen.com instead.",
    mail: "Or write to",
    strip: "Need someone who can design it and build it? Tell me what's on your table. The first call is free.",
  },
  footer: {
    rights: "© {year} AVZ kitchen · Designed and built by Angelica Valenzuela",
    legal: "Legal and social",
    impressum: "Impressum",
    privacy: "Privacy",
  },
  dishesPage: {
    h1: "Projects: UX design, e-commerce and React development by AVZ kitchen",
    word1: "all ",
    word2: "dishes",
    intro: "Every project here started as someone's full basket. These are the dishes that came out of it.",
    introMute: "Pick a chapter, or scroll through everything I've made.",
    filter: "Dish categories",
    all: "All",
    chapter: "Chapter",
    count: "{n} dishes",
    countOne: "1 dish",
    prev: "Previous {name} dish",
    next: "Next {name} dish",
    chapters: {
      "e-commerce": {
        name: "E-commerce",
        word: "e-commerce",
        left: ["shops", "that"],
        right: ["sell", "online"],
        statement: "Product pages, shops and Amazon A+ content that tell the product's story, so browsing turns into buying.",
      },
      "web-development": {
        name: "Web development",
        word: "react",
        left: ["built"],
        right: ["to last"],
        statement: "Web apps and websites in React, designed and coded by the same person, so nothing gets lost on the way.",
      },
      "ux-ui": {
        name: "UX/UI",
        word: "ux/ui",
        left: ["for"],
        right: ["everyone"],
        statement: "Interfaces people understand on the first try, with or without a screen reader.",
      },
      branding: {
        name: "Branding",
        word: "brands",
        left: ["drawn"],
        right: ["by hand"],
        statement: "Logos, packaging and illustration for small brands.",
      },
    },
  },
  dish: {
    back: "All dishes",
    caseStudy: "Case study",
    role: "Category",
    platforms: "Made with",
    year: "Year",
    live: "Live",
    visit: "Visit the live site",
    brandBook: "Open the brand book",
    steps: "How it was made",
    screens: "Screens",
    result: "What I learned",
    next: "next dish",
    notFound: "I can't find this dish.",
  },
  services: {
    back: "Back to the kitchen",
    tags: "UX audit · conversion · accessibility",
    title: ["kitchen table", "UX audit"],
    note: "Fixed fee. No surprises.",
    intro: "Visitors leave somewhere between looking and buying, and you don't know where. I go through your website, shop or app the way your customers do, and you get a clear list of what to fix first.",
    facts: [
      ["For", "Websites, shops and apps"],
      ["Format", "Kickoff call + review"],
      ["Fee", "Fixed, agreed before we start"],
    ],
    getTitle: "what you get",
    get: [
      ["A prioritised fix list", "Every issue ranked by impact and effort, so your team knows what to tackle first."],
      ["Annotated screens", "Your own screens, marked up with what to change and why."],
      ["A walkthrough video", "A recorded walkthrough you can share with your developers and partners."],
      ["An accessibility quick check", "The biggest WCAG problems flagged, so nobody gets locked out."],
    ],
    stepsTitle: "how it works",
    steps: [
      ["Book a time", "Tell me what to look at and pick a time for the kickoff."],
      ["Kickoff call", "Your goals, your customers and where it hurts."],
      ["I review", "Every step from landing to paying, mobile first."],
      ["You get the plan", "Fix list, screens and video. I can build the fixes too."],
    ],
    proofKicker: "The same approach on a real project",
    proofText: "For NATURGUT, I rebuilt the product pages around each product's story, on Shopify and Amazon.",
    moreTitle: "need more than an audit?",
    more: [
      ["Websites & shops", "Websites and Shopify stores, designed and built to turn visitors into customers."],
      ["Web apps & products", "Apps and dashboards: from first flows to a fast React front-end."],
      ["Accessibility", "WCAG reviews and fixes, so every customer can browse, book and pay."],
    ],
    ask: "Ask about it",
    pantryTitle: "the pantry",
    pantrySr: ": tech stack",
    pantryText: "The tools I work with every day.",
    pantry: ["React", "JavaScript", "HTML & CSS", "Shopify", "Amazon A+ content", "UX research", "UI design", "WCAG accessibility"],
    faqTitle: "questions",
    faq: [
      ["Is it only for food and drink businesses?", "No. Any website, shop or app where people need to find, choose and pay. Food and drink is a growing focus of mine."],
      ["What do I need to prepare?", "A link or test access, and time for the kickoff call. Analytics access helps but isn't required."],
      ["Can you also fix what you find?", "Yes. I design and build in React and Shopify, quoted separately once you have the plan."],
      ["What does it cost?", "A fixed fee, agreed before we start. Send me a link and I'll quote it."],
    ],
    bookIntro: "Pick what you need and send a link. I'll reply within two working days.",
    bookTopics: [
      { value: "UX audit", label: "UX audit" },
      { value: "Website or shop", label: "website or shop" },
      { value: "Web app", label: "web app" },
      { value: "Accessibility", label: "accessibility" },
    ],
    bookLink: "Link to your website, shop or app",
    bookSend: "Book a UX audit",
  },
};

const de = {
  seo: {
    home: {
      title: "Freelance UX-Designerin & React-Entwicklerin | Angelica Valenzuela",
      description: "Freelance UX-Designerin und React-Entwicklerin in Deutschland. Ich gestalte und baue Websites, Shopify-Shops und Web-Apps für Gründer:innen und Unternehmen.",
    },
    dishes: {
      title: "Projekte: UX-Design, Shopify und React Case Studies | AVZ kitchen",
      description: "Case Studies von Angelica Valenzuela: Shopify- und Amazon-Shops, React-Web-Apps und barrierefreies App-Design, für Marken wie WDR und Partner Tech.",
    },
    services: {
      title: "UX-Audit für Websites, Shops und Apps | AVZ kitchen",
      description: "Ein UX-Audit zum Festpreis für deine Website, deinen Shopify-Shop oder deine Web-App, dazu E-Commerce-Design, React-Entwicklung und Barrierefreiheit.",
    },
    dish: "{title}: {subtitle} | Case Study von Angelica Valenzuela",
  },
  nav: {
    how: "Wie ich koche",
    dishes: "Gerichte",
    services: "Leistungen",
    about: "Über mich",
    cta: "Lass uns kochen",
    menu: "Menü",
    close: "Schließen",
    home: "AVZ kitchen, Startseite",
    main: "Hauptmenü",
    mobile: "Hauptmenü, mobil",
    language: "English",
    languageShort: "EN",
  },
  hero: {
    h1: "Angelica Valenzuela, UX-Designerin und React-Entwicklerin: Websites, Shops und Web-Apps für Gründer:innen und Unternehmen, von Grund auf gestaltet und entwickelt",
    role: "UX-Designerin & React-Entwicklerin",
    meta: ["Freelance", "In Deutschland", "Remote"],
    metaLabel: "Eckdaten",
    newTab: "(öffnet in neuem Tab)",
    intro: "Ich helfe Gründer:innen und Unternehmen, aus einem vollen Korb an Ideen eine Website, einen Shop oder eine Web-App zu machen, die Menschen gern nutzen.",
    introMute: "Ich gestalte sie, dann baue ich sie. Eine Person, von der ersten Skizze bis zum Launch.",
    lede: "Schichten schälen, das Herz finden, in React bauen.",
    cta: "Lass uns kochen",
  },
  how: {
    title: "wie ich koche",
    titleSr: ": wie ich arbeite",
    steps: [
      { title: "wie ich koche", text: "Die meisten Projekte beginnen gleich: mit einem vollen Korb aus Zielen, Ideen und Seiten, die halb funktionieren. Ich behandle ihn wie eine Artischocke." },
      { title: "Schichten schälen", text: "Zuerst sprechen wir über deine Ziele, deine Kund:innen und das, was du schon hast. Ich schäle Schicht für Schicht ab, bis wir beide sehen, was zählt." },
      { title: "das Herz finden", text: "In der Mitte liegt das, was deine Nutzer:innen am meisten brauchen. Daraus forme ich Abläufe und Screens, die du durchklicken und freigeben kannst, bevor gebaut wird." },
      { title: "in React bauen", text: "Dann schreibe ich den Code selbst, damit bei keiner Übergabe etwas verloren geht. Was du freigibst, geht so live: schnell, barrierefrei und bereit zu wachsen." },
    ],
    tags: ["Deine Ziele", "Deine Kund:innen", "Deine Nutzer:innen", "Deine Marke"],
    art: "Eine Artischocke wird geschält, ihr Herz freigelegt und in einer Pfanne gekocht",
  },
  dishes: {
    title: "signature-gerichte",
    titleSr: ": ausgewählte Projekte",
    all: "Alle Gerichte",
    view: "Gericht ansehen",
    live: "Live-Seite",
  },
  about: {
    title: ["eine Küche,", "ein Paar Hände"],
    text: "Ich bin Angelica. Seit fünf Jahren gestalte und baue ich Shops, Apps und Websites, unter anderem für Partner Tech, LEO und den WDR. Bei mir sprichst du mit der Person, die die Arbeit macht, von der ersten Frage bis zur letzten Zeile Code.",
    portraitAlt: "Porträt von Angelica Valenzuela",
    more: "Meine Geschichte lesen",
  },
  contact: {
    title: "lass uns kochen",
    titleSr: ": Kontakt",
    intro: "Erzähl mir, was auf deinem Tisch liegt: eine neue Idee, eine Website, die nicht verkauft, ein Shop, der Pflege braucht, oder ein Team, das ein extra Paar Hände braucht. Das erste Gespräch ist kostenlos und dauert 30 Minuten.",
    legend: "Was kochen wir? Wähle alles, was passt.",
    topics: [
      { value: "UX audit", label: "UX-Audit" },
      { value: "Website", label: "Website" },
      { value: "Online shop", label: "Onlineshop" },
      { value: "Web app", label: "Web-App" },
      { value: "Accessibility", label: "Barrierefreiheit" },
      { value: "Freelance role / contract", label: "Freelance-Rolle / Vertrag" },
      { value: "Not sure yet", label: "noch unklar" },
    ],
    name: "Dein Name",
    business: "Unternehmen oder Produkt",
    email: "E-Mail",
    website: "Website (falls vorhanden)",
    message: "Was sollte ich zuerst wissen?",
    offer: "Unsicher, wo du anfangen sollst? Das Kitchen Table UX Audit ist ein Festpreis-Review deiner Website, deines Shops oder deiner App, mit einer Liste, was du zuerst angehen solltest.",
    send: "Senden",
    sending: "Wird gesendet…",
    invalid: "Bitte gib deinen Namen und eine gültige E-Mail an.",
    success: "Danke. Ich antworte innerhalb von zwei Werktagen.",
    error: "Da ist etwas schiefgelaufen. Schreib mir bitte an hello@avzkitchen.com.",
    mail: "Oder schreib an",
    strip: "Du brauchst jemanden, der gestaltet und baut? Erzähl mir, was auf deinem Tisch liegt. Das erste Gespräch ist kostenlos.",
  },
  footer: {
    rights: "© {year} AVZ kitchen · Gestaltet und gebaut von Angelica Valenzuela",
    legal: "Rechtliches und Social Media",
    impressum: "Impressum",
    privacy: "Datenschutz",
  },
  dishesPage: {
    h1: "Projekte: UX-Design, E-Commerce und React-Entwicklung von AVZ kitchen",
    word1: "alle ",
    word2: "gerichte",
    intro: "Jedes Projekt hier begann als voller Korb. Das sind die Gerichte, die daraus wurden.",
    introMute: "Wähle ein Kapitel oder scrolle durch alles, was ich gemacht habe.",
    filter: "Kategorien",
    all: "Alle",
    chapter: "Kapitel",
    count: "{n} Gerichte",
    countOne: "1 Gericht",
    chapters: {
      "e-commerce": {
        name: "E-Commerce",
        left: ["shops, die"],
        right: ["online", "verkaufen"],
        statement: "Produktseiten, Shops und Amazon-A+-Content, die die Geschichte des Produkts erzählen, damit aus Stöbern Kaufen wird.",
      },
      "web-development": {
        name: "Webentwicklung",
        left: ["gebaut"],
        right: ["für lange"],
        statement: "Web-Apps und Websites in React, gestaltet und programmiert von derselben Person, damit unterwegs nichts verloren geht.",
      },
      "ux-ui": {
        name: "UX/UI",
        left: ["für"],
        right: ["alle"],
        statement: "Oberflächen, die man beim ersten Versuch versteht, mit oder ohne Screenreader.",
      },
      branding: {
        name: "Branding",
        word: "marken",
        left: ["von Hand"],
        right: ["gezeichnet"],
        statement: "Logos, Verpackungen und Illustrationen für kleine Marken.",
      },
    },
    prev: "Vorheriges Gericht: {name}",
    next: "Nächstes Gericht: {name}",
  },
  dish: {
    back: "Alle Gerichte",
    caseStudy: "Fallstudie",
    role: "Kategorie",
    platforms: "Gemacht mit",
    year: "Jahr",
    live: "Live",
    visit: "Live-Seite besuchen",
    brandBook: "Brand Book öffnen",
    steps: "So ist es entstanden",
    screens: "Screens",
    result: "Was ich gelernt habe",
    next: "nächstes Gericht",
    notFound: "Dieses Gericht finde ich nicht.",
  },
  services: {
    back: "Zurück in die Küche",
    tags: "UX-Audit · Conversion · Barrierefreiheit",
    title: ["Küchentisch-", "UX-Audit"],
    note: "Festpreis. Keine Überraschungen.",
    intro: "Besucher:innen springen irgendwo zwischen Anschauen und Kaufen ab, und du weißt nicht, wo. Ich gehe durch deine Website, deinen Shop oder deine App, so wie deine Kund:innen, und du bekommst eine klare Liste, was du zuerst angehen solltest.",
    facts: [
      ["Für", "Websites, Shops und Apps"],
      ["Ablauf", "Kickoff-Call + Review"],
      ["Preis", "Fix, vereinbart bevor wir starten"],
    ],
    get: [
      ["Eine priorisierte Fix-Liste", "Jedes Problem nach Wirkung und Aufwand sortiert, damit dein Team weiß, womit es anfangen soll."],
      ["Kommentierte Screens", "Deine eigenen Screens, markiert mit dem, was sich ändern sollte, und warum."],
      ["Ein Walkthrough-Video", "Eine aufgezeichnete Tour, die du mit Entwickler:innen und Partnern teilen kannst."],
      ["Ein Barrierefreiheits-Schnellcheck", "Die größten WCAG-Probleme markiert, damit niemand ausgesperrt wird."],
    ],
    steps: [
      ["Termin buchen", "Sag mir, was ich mir ansehen soll, und wähle einen Termin für den Kickoff."],
      ["Kickoff-Call", "Deine Ziele, deine Kund:innen und wo es hakt."],
      ["Ich prüfe", "Jeden Schritt von der Landingpage bis zur Zahlung, mobile first."],
      ["Du bekommst den Plan", "Fix-Liste, Screens und Video. Die Fixes kann ich auch umsetzen."],
    ],
    proofText: "Für NATURGUT habe ich die Produktseiten rund um die Geschichte jedes Produkts neu gebaut, auf Shopify und Amazon.",
    more: [
      ["Websites & Shops", "Websites und Shopify-Stores, gestaltet und gebaut, um Besucher:innen zu Kund:innen zu machen."],
      ["Web-Apps & Produkte", "Apps und Dashboards: von den ersten Abläufen bis zum schnellen React-Frontend."],
      ["Barrierefreiheit", "WCAG-Reviews und Fixes, damit alle Kund:innen stöbern, buchen und bezahlen können."],
    ],
    faq: [
      ["Ist das nur für Food- und Getränke-Unternehmen?", "Nein. Für jede Website, jeden Shop und jede App, auf der Menschen etwas finden, auswählen und bezahlen. Food und Getränke sind ein wachsender Schwerpunkt von mir."],
      ["Was muss ich vorbereiten?", "Einen Link oder Testzugang und Zeit für den Kickoff-Call. Zugang zu Analytics hilft, ist aber kein Muss."],
      ["Kannst du das Gefundene auch umsetzen?", "Ja. Ich gestalte und baue in React und Shopify, separat angeboten, sobald du den Plan hast."],
      ["Was kostet es?", "Ein Festpreis, vereinbart bevor wir starten. Schick mir einen Link, und ich mache dir ein Angebot."],
    ],
    bookTopics: [
      { value: "UX audit", label: "UX-Audit" },
      { value: "Website or shop", label: "Website oder Shop" },
      { value: "Web app", label: "Web-App" },
      { value: "Accessibility", label: "Barrierefreiheit" },
    ],
    getTitle: "was du bekommst",
    stepsTitle: "so läuft es ab",
    proofKicker: "Derselbe Ansatz in einem echten Projekt",
    moreTitle: "mehr als ein Audit?",
    ask: "Anfragen",
    pantryTitle: "die Speisekammer",
    pantrySr: ": Tech-Stack",
    pantryText: "Die Werkzeuge, mit denen ich jeden Tag arbeite.",
    faqTitle: "Fragen",
    bookIntro: "Wähle, was du brauchst, und schick einen Link. Ich antworte innerhalb von zwei Werktagen.",
    bookLink: "Link zu deiner Website, deinem Shop oder deiner App",
    bookSend: "UX-Audit buchen",
  },
};

const merge = (base, over) => {
  if (Array.isArray(base) || typeof base !== "object" || base === null) return over ?? base;
  const out = { ...base };
  Object.keys(over || {}).forEach((key) => {
    out[key] = merge(base[key], over[key]);
  });
  return out;
};

const copy = { en, de: merge(en, de) };

/* getCopy("de").nav.how */
export const getCopy = (locale = "en") => copy[locale] || copy.en;

/* "{n} dishes" -> "3 dishes" */
export const fill = (text, values) =>
  Object.entries(values).reduce((out, [key, value]) => out.replaceAll(`{${key}}`, value), text);
