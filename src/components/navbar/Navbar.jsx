import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Link, useLocation } from "react-router-dom";
import ArtichokeMark from "../brand/ArtichokeMark";
import MenuIcon from "./MenuIcon";
import { CV_PATH, EMAIL, LINKEDIN_URL } from "../../data/site";
import { useActiveSection } from "../../hooks/useActiveSection";
import { getLocalizedPath } from "../../i18n/content";
import { getCopy } from "../../i18n/kitchen";
import "./navbar.css";

/*
 * A simple sticky header, always the same: logo, four links, one button.
 * No animation (AV's rule). On phones the links fold into the artichoke
 * "Menu" button, which opens a plum panel ("after dark", AV's pick).
 */
const Navbar = ({ locale = "en" }) => {
  const t = getCopy(locale).nav;
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);

  const home = getLocalizedPath("/", locale);
  const plainPath = pathname.replace(/^\/de/, "") || "/";
  const onHome = plainPath === "/";
  const activeSection = useActiveSection(onHome ? ["how-i-cook", "work", "test-kitchen"] : []);

  const links = [
    { key: "how", label: t.how, to: `${home}#how-i-cook`, current: onHome && activeSection === "how-i-cook" },
    {
      key: "dishes",
      label: t.dishes,
      to: getLocalizedPath("/work", locale),
      current: plainPath.startsWith("/work") || (onHome && activeSection === "work"),
    },
    {
      key: "testKitchen",
      label: t.testKitchen,
      to: getLocalizedPath("/test-kitchen", locale),
      current: plainPath.startsWith("/test-kitchen") || (onHome && activeSection === "test-kitchen"),
    },
    {
      key: "services",
      label: t.services,
      to: getLocalizedPath("/services", locale),
      current: plainPath.startsWith("/services"),
    },
    {
      key: "about",
      label: t.about,
      to: getLocalizedPath("/about", locale),
      current: plainPath.startsWith("/about"),
    },
  ];

  const otherLocale = locale === "de" ? "en" : "de";

  /* close the phone menu on navigation and on Escape */
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    /* the page behind the open panel doesn't scroll */
    document.documentElement.classList.add("k-menu-open");
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("k-menu-open");
    };
  }, [open]);

  const renderLinks = (onClick) =>
    links.map((link) => (
      <Link key={link.key} to={link.to} aria-current={link.current ? "page" : undefined} onClick={onClick}>
        {link.label}
      </Link>
    ));

  return (
    <header className={`k-header k-page${open ? " k-header--open k-dark" : ""}`}>
      <div className="k-wrap k-header__bar">
        <Link to={home} className="k-header__logo" aria-label={t.home}>
          <ArtichokeMark className="k-header__mark" stem={false} />
          <span>
            avz
            <br />
            kitchen
          </span>
        </Link>

        <nav className="k-header__nav" aria-label={t.main}>
          {renderLinks()}
        </nav>

        <div className="k-header__end">
          <Link
            className="k-header__lang"
            to={getLocalizedPath(pathname, otherLocale)}
            lang={otherLocale}
            hrefLang={otherLocale}
            aria-label={`${t.languageShort}, ${t.language}`}
          >
            {t.languageShort}
          </Link>
          <Link to={`${home}#contact`} className="k-btn k-header__cta">
            {t.cta} <span aria-hidden="true">→</span>
          </Link>
          <button
            ref={menuButton}
            type="button"
            className="k-btn k-header__menu"
            aria-expanded={open}
            aria-controls="k-mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <MenuIcon open={open} />
            {open ? t.close : t.menu}
          </button>
        </div>
      </div>

      <div id="k-mobile-nav" className="k-mnav" hidden={!open}>
        <nav className="k-wrap k-mnav__inner" aria-label={t.mobile}>
          <div className="k-mnav__links">
            {links.map((link) => (
              <Link
                key={link.key}
                to={link.to}
                aria-current={link.current ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {link.label.charAt(0).toLowerCase() + link.label.slice(1)}
              </Link>
            ))}
          </div>
          <Link to={`${home}#contact`} className="k-btn k-mnav__cta" onClick={() => setOpen(false)}>
            {t.cta} <span aria-hidden="true">→</span>
          </Link>
          <p className="k-mnav__foot">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <Link to={getLocalizedPath(CV_PATH, locale)} onClick={() => setOpen(false)}>
              CV
            </Link>
          </p>
        </nav>
        <ArtichokeMark className="k-mnav__mark" />
      </div>
    </header>
  );
};

Navbar.propTypes = { locale: PropTypes.oneOf(["en", "de"]) };

export default Navbar;
