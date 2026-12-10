import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Link, useLocation } from "react-router-dom";
import ArtichokeMark from "../brand/ArtichokeMark";
import { useActiveSection } from "../../hooks/useActiveSection";
import { getLocalizedPath } from "../../i18n/content";
import { getCopy } from "../../i18n/kitchen";
import "./navbar.css";

/*
 * A simple sticky header, always the same: logo, four links, one button.
 * No animation (AV's rule). On phones the links fold into a plain "Menu".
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
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const renderLinks = (onClick) =>
    links.map((link) => (
      <Link key={link.key} to={link.to} aria-current={link.current ? "page" : undefined} onClick={onClick}>
        {link.label}
      </Link>
    ));

  return (
    <header className="k-header k-page">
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
            {open ? t.close : t.menu}
          </button>
        </div>
      </div>

      <nav id="k-mobile-nav" className="k-wrap k-header__mobile" aria-label={t.mobile} hidden={!open}>
        {renderLinks(() => setOpen(false))}
        <Link to={`${home}#contact`} onClick={() => setOpen(false)}>
          {t.cta}
        </Link>
      </nav>
    </header>
  );
};

Navbar.propTypes = { locale: PropTypes.oneOf(["en", "de"]) };

export default Navbar;
