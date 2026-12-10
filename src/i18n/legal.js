/*
 * Legal copy: Impressum, privacy policy, CV notice. German is the legally
 * binding version; English is a courtesy translation.
 * Last reviewed: 10 December 2026. Not legal advice: have a lawyer or a
 * generator service (e.g. eRecht24, IT-Recht Kanzlei) check it before launch.
 *
 * Body blocks: a string is a paragraph, an array is a bullet list.
 * {name}, {email}, {address}, {vat} are filled in from src/data/site.js.
 */
const en = {
  updated: "Last updated: 10 December 2026",
  bindingNote: "The German version of this page is the legally binding one.",
  impressum: {
    seoTitle: "Impressum (legal notice) | AVZ kitchen",
    seoDescription: "Legal notice for avzkitchen.com under § 5 DDG: Angelica Valenzuela, AVZ kitchen, Freiburg, Germany.",
    eyebrow: ["Legal notice", "§ 5 DDG"],
    lead: "legal",
    subject: "notice",
    sections: [
      { h: "Provider", body: ["{name}", "trading as {business}", "{address}"] , lines: true },
      { h: "Contact", body: ["Email: {email}", "Contact form: avzkitchen.com/contact"], lines: true },
      { h: "VAT ID", body: ["VAT identification number under § 27a of the German VAT Act (UStG): {vat}"] },
      { h: "Responsible for content", body: ["Responsible for editorial content under § 18 (2) MStV: {name}, address as above."] },
      {
        h: "Consumer dispute resolution",
        body: [
          "I am neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board (§ 36 VSBG).",
        ],
      },
      {
        h: "Liability for content and links",
        body: [
          "I write the content of this website with care but cannot guarantee that it is complete, correct and up to date. Links to other websites lead to content I do not control; I am not responsible for it. If I learn that a linked page breaks the law, I remove the link.",
        ],
      },
      {
        h: "Copyright",
        body: [
          "Texts, designs, illustrations and code on this website are my work unless marked otherwise, and are protected by copyright. Project images are shown with the permission of the respective clients. Please ask before reusing anything.",
        ],
      },
    ],
  },
  privacy: {
    seoTitle: "Privacy policy | AVZ kitchen",
    seoDescription: "How avzkitchen.com handles personal data under the GDPR: hosting, cookies and consent, analytics, the contact form and your rights.",
    eyebrow: ["Privacy policy", "GDPR"],
    lead: "your",
    subject: "privacy",
    intro: "In short: this site sets no cookies and runs no analytics unless you say yes. What you send through the contact form is used only to answer you.",
    sections: [
      {
        h: "1. Who is responsible",
        body: [
          "The controller under Art. 4 (7) GDPR is:",
          ["{name}, {business}", "{address}", "Email: {email}"],
          "I am a freelancer and have not appointed a data protection officer, as none is required.",
        ],
      },
      {
        h: "2. Hosting and server logs",
        body: [
          "This website is hosted by Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, USA. When you open a page, Netlify's servers process technical data that every browser sends: IP address, date and time, the page requested, referrer, browser and operating system. This is needed to deliver the site and keep it secure.",
          "Legal basis: Art. 6 (1) (f) GDPR (legitimate interest in a secure, working website). Netlify processes the data on my behalf under a data processing agreement. Netlify is certified under the EU-US Data Privacy Framework, which the European Commission considers adequate (Art. 45 GDPR); in addition, standard contractual clauses apply. Server logs are deleted by Netlify after a short period.",
        ],
      },
      {
        h: "3. Fonts",
        body: ["The typeface Inter Tight is stored on this website's own server. No connection to Google Fonts or any other font service is made."],
      },
      {
        h: "4. Cookies, local storage and your consent",
        body: [
          "When you first visit, a banner asks whether you allow analytics. Your answer is saved in your browser's local storage (key: avz-cookie-consent), so the banner doesn't ask again. This storage is strictly necessary to respect your choice (§ 25 (2) no. 2 TDDDG).",
          "Analytics only start if you click \"That's fine\". Legal basis: your consent under § 25 (1) TDDDG and Art. 6 (1) (a) GDPR. You can change or withdraw your choice at any time with \"Cookie settings\" in the footer; withdrawal does not affect processing that happened before.",
        ],
      },
      {
        h: "5. Google Analytics (only with consent)",
        body: [
          "With your consent I use Google Analytics 4, provided by Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland. It shows me how visitors use the site (pages viewed, time on page, device type, approximate region). Google Analytics sets cookies (_ga, _ga_*) that are stored for up to 2 years, and IP addresses are not stored by Google Analytics 4.",
          "Data may be transferred to Google LLC in the USA. Google LLC is certified under the EU-US Data Privacy Framework (Art. 45 GDPR). Analytics data is deleted after the retention period set in my account. Google's privacy policy: policies.google.com/privacy.",
        ],
      },
      {
        h: "6. Umami (only with consent)",
        body: [
          "With your consent I also use Umami Cloud (umami.is), a privacy-friendly analytics service that sets no cookies and stores no IP addresses. It counts page views, referrers, browser and country in aggregated form. Legal basis: Art. 6 (1) (a) GDPR.",
        ],
      },
      {
        h: "7. Contact form and email",
        body: [
          "If you write to me through the contact form or by email, I process what you send (name, email address, business, website and your message) to answer you and, if we work together, to prepare and carry out the project. Legal basis: Art. 6 (1) (b) GDPR (steps before or under a contract) and Art. 6 (1) (f) GDPR (answering enquiries).",
          "The contact form is sent through EmailJS, provided by EmailJS Pte. Ltd., Singapore, which forwards your message to my mailbox. EmailJS acts as my processor under its data processing agreement; transfers to Singapore are covered by standard contractual clauses (Art. 46 GDPR).",
          "I delete enquiries that don't lead to a project after 12 months. Data from projects is kept as long as commercial and tax law require (§ 147 AO, § 257 HGB: up to 10 years).",
        ],
      },
      {
        h: "8. CV on Notion and slides on Figma (only on click)",
        body: [
          "My CV is hosted on Notion (Notion Labs, Inc., USA). It only loads when you click \"Load CV\" on the CV page; until then no connection to Notion is made. When it loads, Notion receives your IP address and browser data. Legal basis: Art. 6 (1) (a) GDPR (your click). Notion Labs, Inc. is certified under the EU-US Data Privacy Framework.",
          "The same applies to my product design slides, which are hosted on Figma (Figma, Inc., USA). They only load when you click \"Load slides\" on the product design page. When they load, Figma receives your IP address and browser data. Legal basis: Art. 6 (1) (a) GDPR (your click). Figma, Inc. is certified under the EU-US Data Privacy Framework.",
        ],
      },
      {
        h: "9. Links to social networks",
        body: [
          "Links to LinkedIn, GitHub and Instagram are plain links. No data is sent to these networks unless you click a link; after that, their own privacy policies apply.",
        ],
      },
      {
        h: "10. Your rights",
        body: [
          "You have the right to:",
          [
            "access your data (Art. 15 GDPR)",
            "have incorrect data corrected (Art. 16 GDPR)",
            "have your data deleted (Art. 17 GDPR)",
            "restrict processing (Art. 18 GDPR)",
            "receive your data in a portable format (Art. 20 GDPR)",
            "object to processing based on legitimate interest (Art. 21 GDPR)",
            "withdraw consent at any time with effect for the future (Art. 7 (3) GDPR)",
          ],
          "To use these rights, email {email}. You can also complain to a data protection authority (Art. 77 GDPR). Mine is the State Commissioner for Data Protection and Freedom of Information Baden-Württemberg (LfDI BW), Lautenschlagerstraße 20, 70173 Stuttgart, baden-wuerttemberg.datenschutz.de.",
        ],
      },
      {
        h: "11. Good to know",
        body: [
          "You don't have to give me any personal data to use this website. I don't sell data and don't use automated decision-making or profiling. I update this policy when the site changes.",
        ],
      },
    ],
  },
  cv: {
    seoTitle: "CV | Angelica Valenzuela, UX designer & React developer",
    seoDescription: "The CV of Angelica Valenzuela: UX design, UI design and React development.",
    back: "About",
    lead: "my",
    subject: "cv",
    notice: "My CV is hosted on Notion. When you load it, your browser connects to Notion's servers in the USA and shares your IP address.",
    policy: "Privacy policy",
    load: "Load CV",
    open: "Open on Notion",
    frameTitle: "CV of Angelica Valenzuela",
  },
};

const de = {
  updated: "Stand: 10. Dezember 2026",
  bindingNote: "",
  impressum: {
    seoTitle: "Impressum | AVZ kitchen",
    seoDescription: "Impressum von avzkitchen.com nach § 5 DDG: Angelica Valenzuela, AVZ kitchen, Freiburg im Breisgau.",
    eyebrow: ["Impressum", "§ 5 DDG"],
    lead: "",
    subject: "impressum",
    sections: [
      { h: "Anbieterin", body: ["{name}", "{business}", "{address}"], lines: true },
      { h: "Kontakt", body: ["E-Mail: {email}", "Kontaktformular: avzkitchen.com/de/contact"], lines: true },
      { h: "Umsatzsteuer-ID", body: ["Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: {vat}"] },
      { h: "Verantwortlich für den Inhalt", body: ["Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV: {name}, Anschrift wie oben."] },
      {
        h: "Verbraucherstreitbeilegung",
        body: [
          "Ich bin nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen (§ 36 VSBG).",
        ],
      },
      {
        h: "Haftung für Inhalte und Links",
        body: [
          "Die Inhalte dieser Website erstelle ich mit Sorgfalt, kann aber keine Gewähr für Vollständigkeit, Richtigkeit und Aktualität übernehmen. Links zu anderen Websites führen zu Inhalten, auf die ich keinen Einfluss habe; dafür bin ich nicht verantwortlich. Erfahre ich von Rechtsverstößen auf verlinkten Seiten, entferne ich den Link.",
        ],
      },
      {
        h: "Urheberrecht",
        body: [
          "Texte, Gestaltung, Illustrationen und Code dieser Website sind, soweit nicht anders gekennzeichnet, meine Arbeit und urheberrechtlich geschützt. Projektbilder werden mit Erlaubnis der jeweiligen Kund:innen gezeigt. Bitte frag, bevor du etwas weiterverwendest.",
        ],
      },
    ],
  },
  privacy: {
    seoTitle: "Datenschutzerklärung | AVZ kitchen",
    seoDescription: "Wie avzkitchen.com personenbezogene Daten nach DSGVO verarbeitet: Hosting, Cookies und Einwilligung, Analyse, Kontaktformular und deine Rechte.",
    eyebrow: ["Datenschutz", "DSGVO"],
    lead: "dein",
    subject: "datenschutz",
    intro: "Kurz gesagt: Diese Website setzt keine Cookies und misst nichts, solange du nicht zustimmst. Was du über das Kontaktformular schickst, nutze ich nur, um dir zu antworten.",
    sections: [
      {
        h: "1. Verantwortliche",
        body: [
          "Verantwortlich im Sinne von Art. 4 Nr. 7 DSGVO ist:",
          ["{name}, {business}", "{address}", "E-Mail: {email}"],
          "Ich bin freiberuflich tätig; eine Datenschutzbeauftragte ist nicht vorgeschrieben und nicht benannt.",
        ],
      },
      {
        h: "2. Hosting und Server-Logfiles",
        body: [
          "Diese Website wird bei Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, USA gehostet. Beim Aufruf einer Seite verarbeiten die Server von Netlify technische Daten, die jeder Browser sendet: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Referrer, Browser und Betriebssystem. Das ist nötig, um die Website auszuliefern und sicher zu betreiben.",
          "Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer sicheren, funktionierenden Website). Netlify verarbeitet die Daten in meinem Auftrag auf Grundlage eines Auftragsverarbeitungsvertrags. Netlify ist unter dem EU-US Data Privacy Framework zertifiziert, für das die EU-Kommission ein angemessenes Datenschutzniveau festgestellt hat (Art. 45 DSGVO); zusätzlich gelten Standardvertragsklauseln. Server-Logfiles werden von Netlify nach kurzer Zeit gelöscht.",
        ],
      },
      {
        h: "3. Schriften",
        body: ["Die Schrift Inter Tight liegt auf dem Server dieser Website. Es wird keine Verbindung zu Google Fonts oder einem anderen Schriftendienst aufgebaut."],
      },
      {
        h: "4. Cookies, Local Storage und deine Einwilligung",
        body: [
          "Beim ersten Besuch fragt ein Banner, ob du Analyse erlaubst. Deine Antwort wird im Local Storage deines Browsers gespeichert (Schlüssel: avz-cookie-consent), damit das Banner nicht erneut fragt. Diese Speicherung ist unbedingt erforderlich, um deine Wahl zu respektieren (§ 25 Abs. 2 Nr. 2 TDDDG).",
          "Analyse-Dienste starten nur, wenn du auf „Passt“ klickst. Rechtsgrundlage: deine Einwilligung nach § 25 Abs. 1 TDDDG und Art. 6 Abs. 1 lit. a DSGVO. Du kannst deine Wahl jederzeit über „Cookie-Einstellungen“ im Footer ändern oder widerrufen; der Widerruf berührt die bis dahin erfolgte Verarbeitung nicht.",
        ],
      },
      {
        h: "5. Google Analytics (nur mit Einwilligung)",
        body: [
          "Mit deiner Einwilligung nutze ich Google Analytics 4 der Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Es zeigt mir, wie die Website genutzt wird (aufgerufene Seiten, Verweildauer, Gerätetyp, ungefähre Region). Google Analytics setzt Cookies (_ga, _ga_*), die bis zu 2 Jahre gespeichert werden; IP-Adressen werden von Google Analytics 4 nicht gespeichert.",
          "Daten können an die Google LLC in den USA übermittelt werden. Die Google LLC ist unter dem EU-US Data Privacy Framework zertifiziert (Art. 45 DSGVO). Analysedaten werden nach der in meinem Konto eingestellten Aufbewahrungsdauer gelöscht. Datenschutzerklärung von Google: policies.google.com/privacy.",
        ],
      },
      {
        h: "6. Umami (nur mit Einwilligung)",
        body: [
          "Mit deiner Einwilligung nutze ich außerdem Umami Cloud (umami.is), einen datensparsamen Analysedienst ohne Cookies und ohne Speicherung von IP-Adressen. Er zählt Seitenaufrufe, Referrer, Browser und Land in zusammengefasster Form. Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO.",
        ],
      },
      {
        h: "7. Kontaktformular und E-Mail",
        body: [
          "Wenn du mir über das Kontaktformular oder per E-Mail schreibst, verarbeite ich deine Angaben (Name, E-Mail-Adresse, Unternehmen, Website und Nachricht), um dir zu antworten und, wenn wir zusammenarbeiten, das Projekt vorzubereiten und durchzuführen. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche und vertragliche Maßnahmen) und Art. 6 Abs. 1 lit. f DSGVO (Beantwortung von Anfragen).",
          "Das Kontaktformular wird über EmailJS der EmailJS Pte. Ltd., Singapur, versendet, die deine Nachricht an mein Postfach weiterleitet. EmailJS ist auf Grundlage seines Auftragsverarbeitungsvertrags als Auftragsverarbeiter tätig; Übermittlungen nach Singapur sind durch Standardvertragsklauseln abgesichert (Art. 46 DSGVO).",
          "Anfragen, aus denen kein Projekt entsteht, lösche ich nach 12 Monaten. Projektdaten bewahre ich so lange auf, wie es Handels- und Steuerrecht verlangen (§ 147 AO, § 257 HGB: bis zu 10 Jahre).",
        ],
      },
      {
        h: "8. Lebenslauf auf Notion und Folien auf Figma (nur nach Klick)",
        body: [
          "Mein Lebenslauf liegt bei Notion (Notion Labs, Inc., USA). Er lädt erst, wenn du auf der Lebenslauf-Seite auf „Lebenslauf laden“ klickst; vorher wird keine Verbindung zu Notion aufgebaut. Beim Laden erhält Notion deine IP-Adresse und Browserdaten. Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO (dein Klick). Notion Labs, Inc. ist unter dem EU-US Data Privacy Framework zertifiziert.",
          "Dasselbe gilt für meine Produktdesign-Folien, die bei Figma (Figma, Inc., USA) liegen. Sie laden erst, wenn du auf der Produktdesign-Seite auf „Folien laden“ klickst. Beim Laden erhält Figma deine IP-Adresse und Browserdaten. Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO (dein Klick). Figma, Inc. ist unter dem EU-US Data Privacy Framework zertifiziert.",
        ],
      },
      {
        h: "9. Links zu sozialen Netzwerken",
        body: [
          "Links zu LinkedIn, GitHub und Instagram sind einfache Links. Erst wenn du einen Link anklickst, werden Daten an das jeweilige Netzwerk übertragen; ab dann gilt dessen Datenschutzerklärung.",
        ],
      },
      {
        h: "10. Deine Rechte",
        body: [
          "Du hast das Recht auf:",
          [
            "Auskunft über deine Daten (Art. 15 DSGVO)",
            "Berichtigung unrichtiger Daten (Art. 16 DSGVO)",
            "Löschung (Art. 17 DSGVO)",
            "Einschränkung der Verarbeitung (Art. 18 DSGVO)",
            "Datenübertragbarkeit (Art. 20 DSGVO)",
            "Widerspruch gegen Verarbeitung auf Grundlage berechtigter Interessen (Art. 21 DSGVO)",
            "Widerruf einer Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO)",
          ],
          "Schreib mir dafür an {email}. Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO). Für mich zuständig ist der Landesbeauftragte für den Datenschutz und die Informationsfreiheit Baden-Württemberg (LfDI BW), Lautenschlagerstraße 20, 70173 Stuttgart, baden-wuerttemberg.datenschutz.de.",
        ],
      },
      {
        h: "11. Gut zu wissen",
        body: [
          "Du musst mir keine personenbezogenen Daten geben, um diese Website zu nutzen. Ich verkaufe keine Daten und nutze keine automatisierten Entscheidungen oder Profiling. Ich passe diese Erklärung an, wenn sich die Website ändert.",
        ],
      },
    ],
  },
  cv: {
    seoTitle: "Lebenslauf | Angelica Valenzuela, UX-Designerin & React-Entwicklerin",
    seoDescription: "Der Lebenslauf von Angelica Valenzuela: UX-Design, UI-Design und React-Entwicklung.",
    back: "Über mich",
    lead: "mein",
    subject: "lebenslauf",
    notice: "Mein Lebenslauf liegt bei Notion. Wenn du ihn lädst, verbindet sich dein Browser mit Servern von Notion in den USA und überträgt deine IP-Adresse.",
    policy: "Datenschutzerklärung",
    load: "Lebenslauf laden",
    open: "Auf Notion öffnen",
    frameTitle: "Lebenslauf von Angelica Valenzuela",
  },
};

export const getLegal = (locale = "en") => (locale === "de" ? de : en);
