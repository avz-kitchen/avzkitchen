import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
  useParams,
} from "react-router-dom";
import { Helmet } from "react-helmet";
import { lazy, Suspense, useState, useEffect } from "react";
import PropTypes from "prop-types";
import Navbar from "./components/navbar/Navbar";
import Home from "./components/pages/Home";
import ContactSection from "./components/contactSection/ContactSection";
import LegacyPage from "./components/layout/LegacyPage";
import Footer from "./components/footer/Footer";
import ScrollToTop from "./components/others/ScrollToTop";
import ErrorBoundary from "./components/layout/ErrorBoundary";
import { LINKEDIN_URL } from "./data/site";
import { LANDING_SLUGS } from "./data/landingPages";
import "./App.scss";
import { getLocaleFromPath } from "./i18n/content";
import { loadGoogleTag, loadUmamiScript } from "./umami";
import CookieBanner from "./components/cookie/CookieBanner";
import { COOKIE_SETTINGS_EVENT } from "./components/cookie/cookieSettings";

/* Home is eager (first paint); every other page loads on demand. */
const Portfolio = lazy(() => import("./components/pages/Portfolio"));
const ProjectDetailRouter = lazy(
  () => import("./components/ProjectDetailRouter"),
);
const Resume = lazy(() => import("./components/pages/Resume"));
const UXPortfolio = lazy(() => import("./components/pages/uxportfolio"));
const ServicesPage = lazy(() => import("./components/pages/ServicesPage"));
const StyleGuide = lazy(() => import("./components/pages/StyleGuide"));
const BioPage = lazy(() => import("./components/pages/BioPage"));
const QuickAuditPage = lazy(() => import("./components/pages/QuickAuditPage"));
const ServiceLandingPage = lazy(
  () => import("./components/pages/ServiceLandingPage"),
);
const ShopifyDesignPage = lazy(
  () => import("./components/pages/ShopifyDesignPage"),
);
const LegalDoc = lazy(() => import("./components/pages/LegalDoc"));
const NotFound = lazy(() => import("./components/pages/NotFound"));
const TestKitchen = lazy(() => import("./components/pages/TestKitchen"));
const NichePage = lazy(() => import("./components/pages/NichePage"));

const COOKIE_CONSENT_KEY = "avz-cookie-consent";

const getStoredConsent = () => {
  if (typeof window === "undefined") {
    return null;
  }

  return window.localStorage.getItem(COOKIE_CONSENT_KEY);
};

const updateGoogleAnalyticsConsent = (consent) => {
  if (typeof window === "undefined") {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag() {
      window.dataLayer.push(arguments);
    };

  const status = consent === "granted" ? "granted" : "denied";
  window.gtag("consent", "update", {
    analytics_storage: status,
  });

  if (consent === "granted") {
    loadGoogleTag("G-234CNNSFBK");
    window.gtag("js", new Date());
    window.gtag("config", "G-234CNNSFBK", { anonymize_ip: true });
  }
};

const applyAnalyticsConsent = (consent) => {
  if (typeof window === "undefined") {
    return;
  }

  const value = consent === "granted" ? "granted" : "denied";
  window.localStorage.setItem(COOKIE_CONSENT_KEY, value);
  updateGoogleAnalyticsConsent(value);
  if (value === "granted") {
    loadUmamiScript();
  }
};

/* /portfolio/:slug → /work/:slug */
function OldWorkRedirect({ prefix = "" }) {
  const { projectUrl } = useParams();
  return <Navigate to={`${prefix}/work/${projectUrl}`} replace />;
}

OldWorkRedirect.propTypes = { prefix: PropTypes.string };

export const AppRoutes = () => {
  const location = useLocation();
  const locale = getLocaleFromPath(location.pathname);
  const currentLang = locale === "de" ? "de" : "en";
  const [cookieConsent, setCookieConsent] = useState(() => getStoredConsent());

  useEffect(() => {
    if (!cookieConsent) {
      return;
    }

    applyAnalyticsConsent(cookieConsent);
  }, [cookieConsent]);

  const handleCookieAccept = () => {
    setCookieConsent("granted");
  };

  const handleCookieReject = () => {
    setCookieConsent("denied");
  };

  /* the footer's "Cookie settings" link opens the banner again */
  useEffect(() => {
    const reopen = () => setCookieConsent(null);
    window.addEventListener(COOKIE_SETTINGS_EVENT, reopen);
    return () => window.removeEventListener(COOKIE_SETTINGS_EVENT, reopen);
  }, []);

  return (
    <>
      {!cookieConsent && (
        <CookieBanner
          locale={locale}
          onAccept={handleCookieAccept}
          onReject={handleCookieReject}
        />
      )}
      <Helmet htmlAttributes={{ lang: currentLang }}>
        <title>
          AVZ kitchen | UX design and React development for founders and
          businesses
        </title>
        <meta name="robots" content="index, follow" />
        <meta
          name="description"
          content="Angelica Valenzuela (AVZ kitchen) designs and builds websites, Shopify shops and React web apps for founders and businesses in Germany and Europe."
        />
        <script type="application/ld+json">
          {`{
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": "https://avzkitchen.com/#person",
                  "name": "Angelica Valenzuela",
                  "alternateName": ["AVZ Kitchen", "AVZKITCHEN"],
                  "url": "https://avzkitchen.com",
                  "jobTitle": "Design Engineer",
                  "description": "Freelance Design Engineer (UX design and React development) based in Germany, working remotely. Angelica Valenzuela designs and builds websites, online shops and web apps for founders and businesses, from UX research and UI design to React development.",
                  "knowsAbout": [
                    "UX design",
                    "UX research",
                    "UI design",
                    "React",
                    "Front-end development",
                    "Shopify",
                    "E-commerce UX",
                    "Amazon A+ Content",
                    "Web accessibility"
                  ],
                  "sameAs": [
                    "${LINKEDIN_URL}",
                    "https://github.com/avz-kitchen",
                    "https://www.instagram.com/avzkitchen",
                    "https://www.twine.net/AngelicaValenzuela",
                    "https://www.xing.com/profile/Angelica_Valenzuela032612",
                    "https://www.behance.net/avzkitchen"
                  ],
                  "founderOf": {
                    "@id": "https://avzkitchen.com/#organization"
                  }
                },
                {
                  "@type": "Organization",
                  "@id": "https://avzkitchen.com/#organization",
                  "name": "AVZ Kitchen",
                  "alternateName": "Angelica Valenzuela Digital Studio",
                  "url": "https://avzkitchen.com",
                  "founder": {
                    "@id": "https://avzkitchen.com/#person"
                  },
                  "description": "AVZ kitchen is the freelance practice of Angelica Valenzuela: UX design and React development for websites, Shopify shops and web apps, for founders and businesses in Germany and Europe.",
                  "areaServed": ["Germany", "Austria", "Switzerland", "Europe"],
                  "knowsAbout": [
                    "UX design",
                    "React development",
                    "Shopify",
                    "E-commerce UX",
                    "Web accessibility"
                  ],
                  "sameAs": [
                    "https://avzkitchen.com"
                  ]
                },
                {
                  "@type": "Service",
                  "name": "UX design and React development",
                  "provider": {
                    "@id": "https://avzkitchen.com/#organization"
                  },
                  "areaServed": ["Germany", "Austria", "Switzerland", "Europe"],
                  "description": "UX audits, UX and UI design, and React front-end development for websites, online shops and web apps."
                }
              ]
            }`}
        </script>
      </Helmet>
      <div className="main-app-content">
        <a className="k-skip" href="#main-content">
          {locale === "de" ? "Zum Inhalt springen" : "Skip to content"}
        </a>
        <ScrollToTop />
        <Navbar locale={locale} />
        <main id="main-content" className="k-page" tabIndex="-1">
          <ErrorBoundary key={location.pathname} locale={locale}>
            <Suspense fallback={null}>
              <Routes>
                <Route path="/" element={<Home locale={locale} />} />
                <Route path="/de" element={<Home locale="de" />} />
                <Route path="/work" element={<Portfolio locale={locale} />} />
                <Route path="/de/work" element={<Portfolio locale="de" />} />
                <Route
                  path="/work/:projectUrl"
                  element={<ProjectDetailRouter locale={locale} />}
                />
                <Route
                  path="/de/work/:projectUrl"
                  element={<ProjectDetailRouter locale="de" />}
                />
                <Route path="/about" element={<BioPage locale={locale} />} />
                <Route path="/de/about" element={<BioPage locale="de" />} />
                {/* old addresses, kept so existing links and search results still work */}
                <Route
                  path="/portfolio"
                  element={<Navigate to="/work" replace />}
                />
                <Route
                  path="/de/portfolio"
                  element={<Navigate to="/de/work" replace />}
                />
                <Route
                  path="/portfolio/:projectUrl"
                  element={<OldWorkRedirect />}
                />
                <Route
                  path="/de/portfolio/:projectUrl"
                  element={<OldWorkRedirect prefix="/de" />}
                />
                <Route path="/bio" element={<Navigate to="/about" replace />} />
                <Route
                  path="/de/bio"
                  element={<Navigate to="/de/about" replace />}
                />
                <Route path="/test-kitchen" element={<TestKitchen locale={locale} />} />
                <Route path="/de/test-kitchen" element={<TestKitchen locale="de" />} />
                <Route path="/lab" element={<Navigate to="/test-kitchen" replace />} />
                <Route path="/de/lab" element={<Navigate to="/de/test-kitchen" replace />} />
                <Route path="/styleguide" element={<StyleGuide />} />
                <Route
                  path="/services"
                  element={<ServicesPage locale={locale} />}
                />
                <Route
                  path="/de/services"
                  element={<ServicesPage locale="de" />}
                />
                {LANDING_SLUGS.flatMap((slug) => [
                  <Route
                    key={slug}
                    path={`/services/${slug}`}
                    element={<NichePage slug={slug} locale={locale} />}
                  />,
                  <Route
                    key={`de-${slug}`}
                    path={`/de/services/${slug}`}
                    element={<NichePage slug={slug} locale="de" />}
                  />,
                ])}
                <Route
                  path="/services/quick-ux-audit"
                  element={
                    <LegacyPage>
                      <QuickAuditPage locale={locale} />
                    </LegacyPage>
                  }
                />
                <Route
                  path="/de/services/quick-ux-audit"
                  element={
                    <LegacyPage>
                      <QuickAuditPage locale="de" />
                    </LegacyPage>
                  }
                />
                <Route
                  path="/services/amazon"
                  element={
                    <LegacyPage>
                      <ServiceLandingPage locale={locale} slug="amazon" />
                    </LegacyPage>
                  }
                />
                <Route
                  path="/de/services/amazon"
                  element={
                    <LegacyPage>
                      <ServiceLandingPage locale="de" slug="amazon" />
                    </LegacyPage>
                  }
                />
                <Route
                  path="/services/shopify-design"
                  element={
                    <LegacyPage>
                      <ShopifyDesignPage locale={locale} />
                    </LegacyPage>
                  }
                />
                <Route
                  path="/de/services/shopify-design"
                  element={
                    <LegacyPage>
                      <ShopifyDesignPage locale="de" />
                    </LegacyPage>
                  }
                />
                <Route
                  path="/services/shopify-ux-design"
                  element={
                    <LegacyPage>
                      <ServiceLandingPage
                        locale={locale}
                        slug="shopify-ux-design"
                      />
                    </LegacyPage>
                  }
                />
                <Route
                  path="/de/services/shopify-ux-design"
                  element={
                    <LegacyPage>
                      <ServiceLandingPage
                        locale="de"
                        slug="shopify-ux-design"
                      />
                    </LegacyPage>
                  }
                />
                <Route
                  path="/services/shopify-ux-audit"
                  element={
                    <LegacyPage>
                      <ServiceLandingPage
                        locale={locale}
                        slug="shopify-ux-audit"
                      />
                    </LegacyPage>
                  }
                />
                <Route
                  path="/de/services/shopify-ux-audit"
                  element={
                    <LegacyPage>
                      <ServiceLandingPage locale="de" slug="shopify-ux-audit" />
                    </LegacyPage>
                  }
                />
                <Route
                  path="/services/accessibility-audit"
                  element={
                    <LegacyPage>
                      <ServiceLandingPage
                        locale={locale}
                        slug="accessibility-audit"
                      />
                    </LegacyPage>
                  }
                />
                <Route
                  path="/de/services/accessibility-audit"
                  element={
                    <LegacyPage>
                      <ServiceLandingPage
                        locale="de"
                        slug="accessibility-audit"
                      />
                    </LegacyPage>
                  }
                />
                <Route
                  path="/services/landing-page-design"
                  element={
                    <LegacyPage>
                      <ServiceLandingPage
                        locale={locale}
                        slug="landing-page-design"
                      />
                    </LegacyPage>
                  }
                />
                <Route
                  path="/de/services/landing-page-design"
                  element={
                    <LegacyPage>
                      <ServiceLandingPage
                        locale="de"
                        slug="landing-page-design"
                      />
                    </LegacyPage>
                  }
                />
                <Route
                  path="/contact"
                  element={<ContactSection locale={locale} asPage />}
                />
                <Route
                  path="/de/contact"
                  element={<ContactSection locale="de" asPage />}
                />
                <Route path="/resume" element={<Resume locale={locale} />} />
                <Route path="/de/resume" element={<Resume locale="de" />} />
                <Route
                  path="/productdesign"
                  element={<UXPortfolio locale={locale} />}
                />
                <Route
                  path="/de/productdesign"
                  element={<UXPortfolio locale="de" />}
                />
                <Route
                  path="/impressum"
                  element={<LegalDoc kind="impressum" locale={locale} />}
                />
                <Route
                  path="/de/impressum"
                  element={<LegalDoc kind="impressum" locale="de" />}
                />
                <Route
                  path="/privacy"
                  element={<LegalDoc kind="privacy" locale={locale} />}
                />
                <Route
                  path="/de/privacy"
                  element={<LegalDoc kind="privacy" locale="de" />}
                />
                <Route
                  path="/legal"
                  element={<Navigate to="/impressum" replace />}
                />
                <Route
                  path="/de/legal"
                  element={<Navigate to="/de/impressum" replace />}
                />
                <Route
                  path="/data"
                  element={<Navigate to="/privacy" replace />}
                />
                <Route
                  path="/de/data"
                  element={<Navigate to="/de/privacy" replace />}
                />
                <Route path="*" element={<NotFound locale={locale} />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </main>
        <Footer locale={locale} />
      </div>
    </>
  );
};

export default function AppWrapper() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}
