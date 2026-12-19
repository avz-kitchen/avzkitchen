/*
 * Niche landing pages (light poster page, canvas "Service page · full page").
 * One entry per niche, each with en and de copy. The page template is
 * components/pages/NichePage.jsx; add a niche here and a route in App.jsx.
 *
 * Copy rules from the website brief (Dec 2026):
 * - plain words, first person, no tech terms on the page
 * - no prices; pricing is for the intro call
 * - Naturgut: never any numbers, "while I ran it"
 * - AI automation shows as "soon"
 * - German: "du" for brands and startups, "Sie" for local shops
 */

const NATURGUT_IMAGE = "/optimized/project/naturgut/naturgut-website.webp";

export const LANDING_PAGES = {
  "shopify-for-organic-brands": {
    wordScale: 1,
    caseLink: "/work/naturgut",
    caseImage: NATURGUT_IMAGE,
    en: {
      seo: {
        title: "Shopify for organic brands | Shop design and build | AVZ kitchen",
        description:
          "Shopify shops for organic and sustainable food, cosmetics and home brands. Designed and built by one person, from first sketch to launch. Free intro call.",
      },
      eyebrow: "Shopify for organic brands",
      flank: ["for organic and sustainable brands", "designed and built by one person"],
      word: "shop",
      heroMeta: ["Shopify for organic brands · Germany, remote", "designed and built by one person"],
      headline: ["Your organic product is great.", "Your shop should be too."],
      cta: "Book a free intro call",
      problem: {
        you: "our shop doesn't tell our story.",
        answer: ["your products are good.", "your shop should say so."],
        text: "Many organic brands start with a template. It works, but it looks like every other shop, and visitors leave before they find out why your product is different. I design and build Shopify shops for organic brands, from first sketch to launch.",
      },
      cardsTitle: "what's on the menu?",
      cards: [
        { name: ["design", ""], label: "01", text: "One person from first sketch to the finished shop. Nothing gets lost between designer and developer." },
        { name: ["product", " pages"], label: "02", text: "Pages that tell where your product comes from and answer customers' questions before they ask." },
        { name: ["news", "letter"], label: "03", text: "A sign-up, a welcome email and a newsletter that brings customers back." },
        { name: ["auto", "mate"], label: "04 · new", text: "Orders and repeat tasks that run by themselves. A shop you can update yourself. AI helpers soon." },
      ],
      case: {
        kicker: "here's one i made earlier.",
        name: ["natur", "gut"],
        text: "Ran the Shopify shop, newsletter and social media. Revenue and reach grew organically while I ran it.",
        tags: "shop / newsletter / social media",
        link: "See the project",
        alt: "The NATURGUT online shop",
      },
      after: {
        you: "and after launch? we're a small team.",
        answer: ["less busywork.", "more selling."],
        flow: [
          ["01 · they find you", "a shop that tells your story"],
          ["02 · they order", "in the shop, by WhatsApp or a form"],
          ["03 · it sorts itself", "one clean list, no paper"],
          ["04 · you keep it fresh", "easy to update yourself"],
        ],
      },
      steps: {
        you: "how do we start?",
        items: [
          ["talk", "A free 30-minute call: your products, your customers, what isn't working yet."],
          ["sketch", "I design the shop and product pages. You click through and comment before anything is built."],
          ["build", "I build it in Shopify, so it works the way it was designed, on the phone too."],
          ["launch", "We go live together, and I show you how to change things yourself."],
        ],
      },
      about: {
        kicker: "who's cooking?",
        line: ["i'm angelica.", "i work best with brands i'd buy from."],
        text: "I study nutrition and I'm building my own food brand, so I know the questions customers ask about ingredients and labels. Before that I designed big apps like the WDR radio app and the LEO dictionary. Now I bring that care to small brands that can't afford an agency.",
        portraitAlt: "Angelica Valenzuela",
      },
      faq: {
        title: "questions",
        items: [
          ["What does it cost?", "Every shop is different, so I don't list prices here. After the intro call you get a fixed price, agreed before we start."],
          ["I already have a Shopify shop. Do I need a new one?", "Not always. Often a new home page and better product pages are enough. We decide together in the intro call."],
          ["Can I update the shop myself afterwards?", "Yes. I build it so you can change products, texts and pictures without me, and I show you how."],
          ["Do you work in German?", "Yes, in German and English. I'm based in Germany and work remotely."],
        ],
      },
      contact: {
        me: "your turn. tell me about your shop.",
        legend: "I need help with",
        topics: [
          { value: "New shop", label: "a new shop" },
          { value: "Shop redesign", label: "a redesign" },
          { value: "Product pages", label: "product pages" },
          { value: "Newsletter", label: "newsletter" },
          { value: "Automation", label: "automating tasks" },
        ],
        send: "Book a free intro call",
      },
    },
    de: {
      seo: {
        title: "Shopify für Bio-Marken | Shop-Design und Umsetzung | AVZ kitchen",
        description:
          "Shopify-Shops für Bio- und nachhaltige Marken: Food, Kosmetik und Wohnen. Gestaltet und gebaut von einer Person, vom ersten Entwurf bis zum Launch. Kostenloses Erstgespräch.",
      },
      eyebrow: "Shopify für Bio-Marken",
      flank: ["für Bio- und nachhaltige Marken", "gestaltet und gebaut von einer Person"],
      word: "shop",
      heroMeta: ["Shopify für Bio-Marken · Deutschland, remote", "gestaltet und gebaut von einer Person"],
      headline: ["Dein Bio-Produkt ist gut.", "Dein Shop sollte es auch sein."],
      cta: "Kostenloses Erstgespräch buchen",
      problem: {
        you: "unser Shop erzählt unsere Geschichte nicht.",
        answer: ["deine Produkte sind gut.", "dein Shop sollte das zeigen."],
        text: "Viele Bio-Marken starten mit einem Template. Das funktioniert, sieht aber aus wie jeder andere Shop, und Besucher:innen gehen, bevor sie erfahren, was dein Produkt besonders macht. Ich gestalte und baue Shopify-Shops für Bio-Marken, vom ersten Entwurf bis zum Launch.",
      },
      cardsTitle: "was steht auf der karte?",
      cards: [
        { name: ["design", ""], label: "01", text: "Eine Person vom ersten Entwurf bis zum fertigen Shop. Nichts geht zwischen Design und Entwicklung verloren." },
        { name: ["produkt", "seiten"], label: "02", text: "Seiten, die erzählen, woher dein Produkt kommt, und Fragen beantworten, bevor sie gestellt werden." },
        { name: ["news", "letter"], label: "03", text: "Eine Anmeldung, eine Willkommensmail und ein Newsletter, der Kund:innen zurückbringt." },
        { name: ["auto", "matisch"], label: "04 · neu", text: "Bestellungen und wiederkehrende Aufgaben, die von selbst laufen. Ein Shop, den du selbst pflegst. KI-Helfer bald." },
      ],
      case: {
        kicker: "so sieht das in echt aus.",
        name: ["natur", "gut"],
        text: "Shopify-Shop, Newsletter und Social Media betreut. Umsatz und Reichweite sind in dieser Zeit organisch gewachsen.",
        tags: "Shop / Newsletter / Social Media",
        link: "Zum Projekt",
        alt: "Der NATURGUT Onlineshop",
      },
      after: {
        you: "und nach dem Launch? wir sind ein kleines Team.",
        answer: ["weniger Kleinkram.", "mehr verkaufen."],
        flow: [
          ["01 · sie finden dich", "ein Shop, der deine Geschichte erzählt"],
          ["02 · sie bestellen", "im Shop, per WhatsApp oder Formular"],
          ["03 · es sortiert sich", "eine saubere Liste, kein Papier"],
          ["04 · du hältst es frisch", "leicht selbst zu ändern"],
        ],
      },
      steps: {
        you: "wie fangen wir an?",
        items: [
          ["reden", "Ein kostenloses Gespräch, 30 Minuten: deine Produkte, deine Kund:innen, was noch nicht läuft."],
          ["entwerfen", "Ich gestalte Shop und Produktseiten. Du klickst dich durch und gibst Feedback, bevor gebaut wird."],
          ["bauen", "Ich baue alles in Shopify, so wie entworfen, auch auf dem Handy."],
          ["launchen", "Wir gehen zusammen live, und ich zeige dir, wie du selbst Dinge änderst."],
        ],
      },
      about: {
        kicker: "wer kocht hier?",
        line: ["ich bin Angelica.", "ich arbeite am liebsten für Marken, bei denen ich selbst kaufen würde."],
        text: "Ich studiere Ernährung und baue gerade meine eigene Food-Marke auf. Ich kenne also die Fragen, die Kund:innen zu Zutaten und Etiketten stellen. Davor habe ich große Apps gestaltet, etwa die WDR-App und das LEO-Wörterbuch. Diese Sorgfalt bringe ich jetzt zu kleinen Marken, die sich keine Agentur leisten können.",
        portraitAlt: "Angelica Valenzuela",
      },
      faq: {
        title: "Fragen",
        items: [
          ["Was kostet das?", "Jeder Shop ist anders, deshalb stehen hier keine Preise. Nach dem Erstgespräch bekommst du einen festen Preis, abgesprochen bevor wir starten."],
          ["Ich habe schon einen Shopify-Shop. Brauche ich einen neuen?", "Nicht immer. Oft reichen eine neue Startseite und bessere Produktseiten. Das entscheiden wir zusammen im Erstgespräch."],
          ["Kann ich den Shop danach selbst pflegen?", "Ja. Ich baue ihn so, dass du Produkte, Texte und Bilder ohne mich ändern kannst, und zeige dir, wie es geht."],
          ["Arbeitest du auf Deutsch?", "Ja, auf Deutsch und Englisch. Ich sitze in Deutschland und arbeite remote."],
        ],
      },
      contact: {
        me: "du bist dran. erzähl mir von deinem Shop.",
        legend: "Ich brauche Hilfe bei",
        topics: [
          { value: "New shop", label: "neuer Shop" },
          { value: "Shop redesign", label: "Redesign" },
          { value: "Product pages", label: "Produktseiten" },
          { value: "Newsletter", label: "Newsletter" },
          { value: "Automation", label: "Aufgaben automatisieren" },
        ],
        send: "Kostenloses Erstgespräch buchen",
      },
    },
  },

  "whatsapp-pre-orders": {
    wordScale: 0.59,
    de: {
      youLabel: "Sie",
      seo: {
        title: "WhatsApp-Vorbestellung für Metzgereien und Hofläden | AVZ kitchen",
        description:
          "Vorbestellungen per WhatsApp oder Formular, in einer sauberen Liste. Für Metzgereien, Hofläden und Bäckereien im Südschwarzwald, in Waldshut, Freiburg und am Bodensee.",
      },
      eyebrow: "WhatsApp-Vorbestellung",
      flank: ["für Metzgereien, Hofläden und Bäckereien", "aus dem Südschwarzwald, für die Region"],
      word: "bestellt",
      heroMeta: ["WhatsApp-Vorbestellung für Metzgereien und Hofläden", "aus dem Südschwarzwald, für die Region"],
      headline: ["Vorbestellungen per WhatsApp,", "ohne Zettelwirtschaft."],
      cta: "Unverbindlich anfragen",
      problem: {
        you: "samstags klingelt bei uns ununterbrochen das Telefon.",
        answer: ["eine saubere Liste", "statt Zettelwirtschaft."],
        text: "Vorbestellungen kommen per Telefon, auf Zetteln und als Nachricht. Am Samstagmorgen sucht das Team dann alles zusammen, während die Schlange wächst. Das geht einfacher.",
      },
      cardsTitle: "das richte ich Ihnen ein.",
      cards: [
        { name: ["whats", "app"], label: "01", text: "Ihre Kund:innen bestellen per WhatsApp, so wie sie es gewohnt sind." },
        { name: ["formu", "lar"], label: "02", text: "Ein einfaches Bestellformular auf Ihrer Website, auch für alle ohne WhatsApp." },
        { name: ["eine", " liste"], label: "03", text: "Alle Vorbestellungen landen in einer Liste, sortiert nach Abholtag." },
        { name: ["web", "site"], label: "04 · auf Wunsch", text: "Eine schlichte Website mit Öffnungszeiten, Angebot und Bestellformular." },
      ],
      story: {
        kicker: "warum ich?",
        name: ["nachbarin", " und kundin."],
        text: "Meine Wurzeln liegen im Südschwarzwald, und ich kaufe selbst in Metzgereien und Hofläden der Region ein. Die Schlange am Samstagmorgen kenne ich von der anderen Seite der Theke.",
      },
      after: {
        you: "und was ändert sich für mein Team?",
        answer: ["weniger Telefon.", "mehr Zeit an der Theke."],
        flow: [
          ["01 · bestellt", "per WhatsApp oder Formular"],
          ["02 · gesammelt", "eine Liste, nach Abholtag sortiert"],
          ["03 · gepackt", "das Team packt nach Liste"],
          ["04 · abgeholt", "ohne Suchen, ohne Zettel"],
        ],
      },
      steps: {
        you: "wie läuft die Einrichtung ab?",
        items: [
          ["gespräch", "Wir sprechen darüber, wie Sie heute Bestellungen annehmen. Gern bei Ihnen im Laden."],
          ["einrichten", "Ich richte WhatsApp-Bestellung, Formular und Liste für Ihren Laden ein."],
          ["testen", "Wir probieren alles mit ein paar Testbestellungen aus, bevor Kund:innen davon erfahren."],
          ["loslegen", "Ich zeige Ihrem Team, wie es geht, und bleibe für Fragen erreichbar."],
        ],
      },
      about: {
        kicker: "wer steckt dahinter?",
        line: ["ich bin Angelica.", "ich gestalte und baue Websites und Apps."],
        text: "Ich habe große Apps wie die WDR-App gestaltet und baue Onlineshops für Bio-Marken. Für Läden in der Region mache ich es bewusst einfach: wenige Werkzeuge, klare Abläufe, eine Ansprechpartnerin.",
        portraitAlt: "Angelica Valenzuela",
      },
      faq: {
        title: "Fragen",
        items: [
          ["Wie ist das mit dem Datenschutz?", "Ich richte die Bestellung so ein, dass nur die nötigen Angaben erfasst werden, und sage Ihnen, was in Ihre Datenschutzerklärung gehört. Wer kein WhatsApp nutzen möchte, bestellt über das Formular."],
          ["Was kosten die Werkzeuge?", "Je nach Lösung fallen kleine monatliche Gebühren für die Werkzeuge an. Die genauen Kosten bespreche ich mit Ihnen, bevor wir starten."],
          ["Brauche ich dafür eine neue Website?", "Nein. Das Formular passt auch in Ihre bestehende Website. Wenn Sie noch keine haben, baue ich gern eine einfache."],
          ["Kommen Sie auch vorbei?", "Ja. Im Südschwarzwald, in Waldshut, Freiburg und am Bodensee komme ich gern persönlich in den Laden."],
        ],
      },
      contact: {
        me: "erzählen Sie mir von Ihrem Laden.",
        legend: "Ich interessiere mich für",
        topics: [
          { value: "WhatsApp pre-orders", label: "WhatsApp-Bestellung" },
          { value: "Order form", label: "Bestellformular" },
          { value: "Simple website", label: "einfache Website" },
        ],
        send: "Unverbindlich anfragen",
        form: {
          name: "Ihr Name",
          message: "Was sollte ich zuerst wissen?",
          privacyNote: "Ich nutze Ihre Angaben nur, um Ihnen zu antworten.",
          invalid: "Bitte geben Sie Ihren Namen und eine gültige E-Mail an.",
          error: "Da ist etwas schiefgelaufen. Schreiben Sie mir bitte an hello@avzkitchen.com.",
          mail: "Oder schreiben Sie an",
          intro:
            "Erzählen Sie mir, was auf Ihrem Tisch liegt: eine neue Idee, eine Website, die nicht verkauft, ein Shop, der Pflege braucht, oder ein Team, das ein extra Paar Hände braucht. Das erste Gespräch ist kostenlos und dauert 30 Minuten.",
          offer:
            "Unsicher, wo Sie anfangen sollen? Das Kitchen Table UX Audit ist ein Festpreis-Review Ihrer Website, Ihres Shops oder Ihrer App, mit einer Liste, was Sie zuerst angehen sollten.",
          book: "Oder buchen Sie ein 30-Minuten-Gespräch",
          success: "Danke. Ich antworte innerhalb von zwei Werktagen.",
        },
      },
    },
    en: {
      seo: {
        title: "WhatsApp pre-orders for butchers and farm shops | AVZ kitchen",
        description:
          "Pre-orders by WhatsApp or web form, in one clean list. For butchers, farm shops and bakeries in the southern Black Forest, Waldshut, Freiburg and Lake Constance.",
      },
      eyebrow: "WhatsApp pre-orders",
      flank: ["for butchers, farm shops and bakeries", "from the Black Forest, for the region"],
      word: "ordered",
      heroMeta: ["WhatsApp pre-orders for butchers and farm shops", "from the Black Forest, for the region"],
      headline: ["WhatsApp pre-orders", "without the paper chaos."],
      cta: "Ask for a quick chat",
      problem: {
        you: "on Saturdays our phone never stops ringing.",
        answer: ["one clean list", "instead of paper chaos."],
        text: "Pre-orders come in by phone, on paper slips and as messages. On Saturday morning the team pieces it all together while the queue grows. There's an easier way.",
      },
      cardsTitle: "here's what i set up.",
      cards: [
        { name: ["whats", "app"], label: "01", text: "Your customers order by WhatsApp, the way they're used to." },
        { name: ["web", " form"], label: "02", text: "A simple order form on your website, for everyone without WhatsApp." },
        { name: ["one", " list"], label: "03", text: "Every pre-order lands in one list, sorted by pick-up day." },
        { name: ["web", "site"], label: "04 · if you like", text: "A simple website with opening hours, what you sell and the order form." },
      ],
      story: {
        kicker: "why me?",
        name: ["neighbour", " and customer."],
        text: "My roots are in the southern Black Forest, and I shop at the region's butchers and farm shops myself. I know the Saturday queue from the other side of the counter.",
      },
      after: {
        you: "and what changes for my team?",
        answer: ["fewer phone calls.", "more time at the counter."],
        flow: [
          ["01 · ordered", "by WhatsApp or the form"],
          ["02 · collected", "one list, sorted by pick-up day"],
          ["03 · packed", "the team packs from the list"],
          ["04 · picked up", "no searching, no paper slips"],
        ],
      },
      steps: {
        you: "how does setup work?",
        items: [
          ["talk", "We talk about how you take orders today. In your shop, if you like."],
          ["set up", "I set up WhatsApp ordering, the form and the list for your shop."],
          ["test", "We try everything with a few test orders before customers hear about it."],
          ["go", "I show your team how it works and stay around for questions."],
        ],
      },
      about: {
        kicker: "who's behind it?",
        line: ["i'm angelica.", "i design and build websites and apps."],
        text: "I've designed big apps like the WDR radio app and I build online shops for organic brands. For local shops I keep it simple on purpose: few tools, clear steps, one person to call.",
        portraitAlt: "Angelica Valenzuela",
      },
      faq: {
        title: "questions",
        items: [
          ["What about data protection?", "I set up ordering so it only collects what's needed, and tell you what belongs in your privacy policy. Anyone who doesn't want to use WhatsApp orders through the form."],
          ["What do the tools cost?", "Depending on the setup there are small monthly fees for the tools. I go through the exact costs with you before we start."],
          ["Do I need a new website?", "No. The form fits into your current website. If you don't have one yet, I'm happy to build a simple one."],
          ["Do you come by in person?", "Yes. In the southern Black Forest, Waldshut, Freiburg and around Lake Constance I'm happy to visit your shop."],
        ],
      },
      contact: {
        me: "tell me about your shop.",
        legend: "I'm interested in",
        topics: [
          { value: "WhatsApp pre-orders", label: "WhatsApp ordering" },
          { value: "Order form", label: "an order form" },
          { value: "Simple website", label: "a simple website" },
        ],
        send: "Ask for a quick chat",
      },
    },
  },
};

export const LANDING_SLUGS = Object.keys(LANDING_PAGES);

export const getLandingPage = (slug, locale = "en") => {
  const page = LANDING_PAGES[slug];
  if (!page) return null;
  const { en, de, ...shared } = page;
  return { ...shared, ...(locale === "de" ? de : en) };
};
