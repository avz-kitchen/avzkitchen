import { Component } from "react";
import PropTypes from "prop-types";
import { EMAIL } from "../../data/site";

const COPY = {
  en: { lead: "something", subject: "burnt", intro: "This page didn't load. Please reload it, or write to me at", reload: "Reload page" },
  de: { lead: "etwas ist", subject: "angebrannt", intro: "Diese Seite hat nicht geladen. Lade sie bitte neu oder schreib mir an", reload: "Seite neu laden" },
};

/* Catches render errors in a page so one broken page doesn't blank the
   whole site. Keyed by path in App.jsx, so it resets on navigation. */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    console.error(error, info?.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    const t = COPY[this.props.locale] || COPY.en;
    return (
      <section className="k-wrap k-hero" aria-labelledby="err-h1">
        <h1 className="k-display" id="err-h1">
          <span className="k-display__lead">{t.lead} </span>
          <span className="k-display__subject">{t.subject}</span>
        </h1>
        <p className="k-hero__intro">
          {t.intro} <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
        <div className="k-hero__acts">
          <button type="button" className="k-btn k-btn--fill" onClick={() => window.location.reload()}>
            {t.reload}
          </button>
        </div>
      </section>
    );
  }
}

ErrorBoundary.propTypes = { children: PropTypes.node, locale: PropTypes.string };
