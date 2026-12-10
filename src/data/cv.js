/*
 * CV content, from Angelica's two PDFs (Dec 2026). The /resume page shows it
 * and scripts/cv-pdf.mjs prints it to the two downloadable PDFs, so the page
 * and the PDFs never disagree. The CV itself is in English on both locales.
 *
 * Kept off the public CV on purpose: date of birth, phone number and street.
 */
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "./site";

const strip = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export const CV_FILES = {
  freelance: "/cv/angelica-valenzuela-cv-freelance.pdf",
  career: "/cv/angelica-valenzuela-cv-career.pdf",
};

export const CV_PERSON = {
  first: "angelica",
  last: "valenzuela",
  role: "Freelance UX designer & React developer",
  location: "Based in Germany · remote",
  contact: [
    { label: EMAIL, href: `mailto:${EMAIL}` },
    { label: "avzkitchen.com/work", href: "https://avzkitchen.com/work" },
    { label: strip(LINKEDIN_URL), href: LINKEDIN_URL },
    { label: strip(GITHUB_URL), href: GITHUB_URL },
  ],
};

const SKILLS_BASE = [
  {
    h: "Design & UX/UI",
    items: [
      "UX design", "design thinking", "user-centred design", "usability",
      "accessibility (WCAG, ARIA)", "wireframing", "prototyping", "Figma",
      "Adobe XD", "Sketch", "responsive & mobile-first design", "design systems",
    ],
  },
  {
    h: "Front-end development",
    items: [
      "HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Material UI",
      "UI development", "API integration (REST, GraphQL)", "Git & GitHub",
    ],
  },
  {
    h: "Research & testing",
    items: [
      "user research", "usability testing", "A/B testing",
      "analytics (Google Analytics, Hotjar)", "personas", "journey mapping",
    ],
  },
  {
    h: "Collaboration",
    items: [
      "cross-functional teams", "Agile / Scrum", "communication",
      "stakeholder management", "attention to detail",
    ],
  },
];

const SKILLS_FREELANCE = SKILLS_BASE.map((group, i) => {
  if (i === 0) return { ...group, items: [...group.items, "Shopify UX", "Amazon A+ content & store design", "AI image generation"] };
  if (i === 1)
    return {
      ...group,
      items: [...group.items, "Webflow", "WordPress", "Shopify (Liquid, theme customisation)", "Amazon Seller Central"],
    };
  return group;
});

const CERTIFICATIONS = [
  { h: "Certified full-stack web developer", where: "Ironhack", when: "June 2024", note: "Credential ID 105772083" },
  {
    h: "Certified Professional for Usability and User Experience",
    where: "Certible",
    when: "March 2023",
    note: "Credential ID fb62e4be4939fc94f8cc366191344f21",
  },
];

const COURSES = [
  { h: "Web development bootcamp", where: "Ironhack, Barcelona, Spain", when: "June 2024" },
  {
    h: "UX/UI design",
    where: "Button School, Barcelona, Spain",
    when: "2023",
    note: "Information architecture, design systems, Figma",
  },
];

const EDUCATION = [
  ...COURSES,
  {
    h: "Integrated design",
    where: "Cologne International School of Design, Cologne",
    when: "2020",
    note: "Coursework: HTML & CSS, creative coding",
  },
  { h: "Fachhochschulreife", where: "Kolleg St. Blasien, St. Blasien", when: "April 2019" },
];

const LANGUAGES = [
  { h: "English", note: "first language" },
  { h: "German", note: "bilingual" },
];

const APPMATICS = {
  role: "Junior UX/UI designer",
  org: "Appmatics GmbH",
  place: "Cologne, Germany",
  when: "Jan 2023 – Dec 2023",
  points: [
    "Helped redesign the WDR and LEO apps, adding new features that improved the overall user experience.",
    "Built design systems to keep the products consistent across platforms.",
    "Ran user research and usability tests to inform design decisions, improving accessibility and usability.",
    "Worked closely with the developers on new features and supported the front end in HTML, CSS and JavaScript.",
    "Contributed to the design and development of other SaaS products.",
  ],
};

const MOKEBO = {
  role: "Junior e-commerce designer",
  org: "mokebo GmbH",
  place: "Cologne, Germany",
  when: "Apr 2021 – Dec 2021",
  points: [
    "Applied the corporate identity and design principles to web and mobile.",
    "Set up and relaunched the online shops on Shopify and Amazon Seller Central.",
    "Kept optimising the e-commerce flows for customer satisfaction, retention and the shopping experience.",
  ],
};

export const CV_VERSIONS = {
  freelance: {
    summary:
      "I'm Angelica, a freelance UX designer and React developer. I combine user insights, design and code to build digital products and brands, and I run projects from the first concept to a polished launch.",
    experienceTitle: "Freelance projects",
    experience: [
      {
        role: "Full-stack development for Partner Tech",
        org: "Scriptflow GmbH",
        place: "Remote, Germany",
        when: "Nov 2024 – present",
        points: [
          "Develop the React front end and the localisation of Partner Tech's platform.",
          "Built a web shop with React and Builder.io, including localisation.",
          "Ran an accessibility audit to improve usability for all user groups.",
        ],
      },
      {
        role: "Webflow development",
        org: "JP Shossystem Limited",
        place: "Remote",
        when: "Jan 2026 – May 2026",
        points: ["Built the company website in Webflow, including custom components."],
      },
      {
        role: "Catalogue design and AI product imagery",
        org: "Hevea",
        place: "Remote",
        when: "Jan 2026 – Mar 2026",
        points: ["Designed the product catalogue.", "Generated the product images with AI."],
      },
      {
        role: "Amazon listing optimisation",
        org: "Onua GmbH",
        place: "Remote, Germany",
        when: "Mar 2025",
        points: [
          "Optimised Amazon product listings for visibility and conversion.",
          "Created A+ content and kept the brand consistent across listings.",
        ],
      },
      {
        role: "E-commerce and Amazon listing optimisation",
        org: "NATURGUT GmbH",
        place: "St. Blasien, Germany",
        when: "Sep 2024 – Dec 2024",
        points: [
          "Migrated the web shop to Shopify.",
          "Improved the Shopify UX and the Amazon listings to raise conversion.",
        ],
      },
      {
        role: "Web design and development",
        org: "Philip Kehela",
        place: "Remote, Germany",
        when: "Feb 2023 – Jul 2023",
        points: ["Led the full rebrand and logo design.", "Designed and built the website in Elementor."],
      },
      {
        role: "Branding and Amazon listing optimisation",
        org: "mokebo GmbH",
        place: "Remote, Germany",
        when: "Apr 2022 – Jun 2022",
        points: [
          "Created custom icons and brand assets.",
          "Planned and built Amazon A+ content to improve product performance.",
        ],
      },
    ],
    employmentTitle: "Employment",
    /* shorter here, so the freelance CV stays on one page */
    employment: [
      {
        ...APPMATICS,
        points: [
          "Helped redesign the WDR and LEO apps, built design systems and ran user research and usability tests.",
          "Supported the developers on the front end in HTML, CSS and JavaScript.",
        ],
      },
      {
        ...MOKEBO,
        points: ["Set up and relaunched the online shops on Shopify and Amazon Seller Central, and kept optimising the shopping flows."],
      },
    ],
    skills: SKILLS_FREELANCE,
    certifications: CERTIFICATIONS,
    educationTitle: "Courses",
    education: COURSES,
    languages: LANGUAGES,
  },
  career: {
    summary:
      "I'm Angelica, a UX designer and React developer. I bring together research, design and technology to build digital products and brands that improve the user experience, and I manage projects from concept to completion.",
    experienceTitle: "Experience",
    experience: [
      {
        role: "Freelance UX designer & developer",
        org: "Self-employed",
        place: "Germany",
        when: "Sep 2022 – present",
        points: [
          "Design and build brand identities, websites and e-commerce, on Shopify, Webflow and Amazon Seller Central among others.",
          "Lead projects from concept to launch, including UX/UI design and payment integration.",
          "Run market and user research to shape the design and improve conversion.",
          "Strengthen clients' online presence and customer loyalty.",
        ],
      },
      {
        role: "Full-stack web development bootcamp",
        org: "Ironhack",
        place: "Germany",
        when: "Apr 2024 – Jul 2024",
        points: [
          "Built responsive apps with HTML, CSS, JavaScript, React, Node.js and MongoDB, with a focus on usability, clean UI and end-to-end functionality.",
        ],
      },
      APPMATICS,
      MOKEBO,
      {
        role: "Media design working student",
        org: "whylder GmbH",
        place: "Cologne, Germany",
        when: "Aug 2020 – Mar 2021",
        points: [
          "Turned client templates into print-ready and digital formats in Photoshop and After Effects.",
        ],
      },
      {
        role: "Media design intern & working student",
        org: "twinspirit GmbH",
        place: "Germany",
        when: "May 2019 – Aug 2020",
        points: [
          "Developed branding strategies and moved print materials to online products.",
          "Designed and maintained websites with Adobe Creative Cloud and WordPress.",
          "Planned social media concepts and campaigns.",
        ],
      },
    ],
    skills: SKILLS_BASE,
    certifications: CERTIFICATIONS,
    educationTitle: "Education",
    education: EDUCATION,
    languages: LANGUAGES,
  },
};
