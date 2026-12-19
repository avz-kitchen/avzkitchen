import PropTypes from "prop-types";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import TopicPicker from "../contactSection/TopicPicker";
import { useEnquiryForm } from "../contactSection/useEnquiryForm";
import { getLandingPage } from "../../data/landingPages";
import { getLocalizedPath } from "../../i18n/content";
import { getCopy } from "../../i18n/kitchen";
import NotFound from "./NotFound";
import "../contactSection/contact.css";
import "./niche.css";

/*
 * Niche landing page, "poster wall" (option G on the canvas):
 * giant word hero → "you" asks, I answer → four tilted cards →
 * proof poster → after launch → how we start → who's cooking →
 * questions → contact form → giant "let's cook!".
 * Copy lives in data/landingPages.js.
 */
const Split = ({ parts }) => (
  <>
    {parts[0]}
    {parts[1] && (
      <>
        <wbr />
        <strong>{parts[1]}</strong>
      </>
    )}
  </>
);

Split.propTypes = { parts: PropTypes.arrayOf(PropTypes.string).isRequired };

const You = ({ label, children }) => (
  <p className="k-np-you">
    <span className="k-lab k-accent">{label}</span>
    {children}
  </p>
);

You.propTypes = { label: PropTypes.string.isRequired, children: PropTypes.node };

const NichePage = ({ slug, locale = "en" }) => {
  const page = getLandingPage(slug, locale);
  /* the page can override the shared form wording, e.g. "Sie" on local pages */
  const c = { ...getCopy(locale).contact, ...(page?.contact.form || {}) };
  const { bind, topics, setTopics, status, submit } = useEnquiryForm(page ? [page.contact.topics[0].value] : []);
  if (!page) return <NotFound locale={locale} />;

  const de = locale === "de";
  const you = page.youLabel || (de ? "du" : "you");
  const me = de ? "ich" : "me";
  const path = `/services/${slug}`;
  const message = { invalid: c.invalid, sending: c.sending, sent: c.success, error: c.error }[status] || "";
  const proof = page.case || page.story;

  return (
    <div className="k-np">
      <Helmet>
        <title>{page.seo.title}</title>
        <meta name="description" content={page.seo.description} />
        <link rel="canonical" href={`https://avzkitchen.com${getLocalizedPath(path, locale)}`} />
        <link rel="alternate" hrefLang="en" href={`https://avzkitchen.com${path}`} />
        <link rel="alternate" hrefLang="de" href={`https://avzkitchen.com/de${path}`} />
      </Helmet>

      <section className="k-wrap k-np-hero" aria-labelledby="np-h1" style={{ "--np-scale": page.wordScale }}>
        <p className="k-sr">{page.eyebrow}</p>
        <div className="k-np-hero__word">
          <p className="k-lab k-mute k-np-hero__flank">{page.flank[0]}</p>
          <p className="k-np-hero__giant" aria-hidden="true">
            {page.word}
            <span className="k-np-dot">.</span>
          </p>
          <p className="k-lab k-mute k-np-hero__flank k-np-hero__flank--right">{page.flank[1]}</p>
        </div>
        <h1 className="k-np-hero__line" id="np-h1">
          <Split parts={page.headline.map((part, i) => (i === 0 ? `${part} ` : part))} />
        </h1>
        <a className="k-btn k-btn--fill k-btn--big" href="#talk">
          {page.cta} <span aria-hidden="true">→</span>
        </a>
      </section>

      <section className="k-np-poster" aria-labelledby="np-problem">
        <div className="k-wrap">
          <You label={you}>{page.problem.you}</You>
          <h2 className="k-np-giant" id="np-problem">
            <Split parts={page.problem.answer.map((part, i) => (i === 0 ? `${part} ` : part))} />
          </h2>
          <p className="k-lead k-mute k-np-aside">{page.problem.text}</p>
        </div>
      </section>

      <section className="k-np-cards" aria-labelledby="np-cards">
        <div className="k-wrap">
          <h2 className="k-title k-np-center" id="np-cards">
            {page.cardsTitle}
          </h2>
          <ul className="k-np-cards__row">
            {page.cards.map((card) => (
              <li key={card.label} className="k-np-card">
                <p className="k-lab">{card.label}</p>
                <div>
                  <h3 className="k-np-card__name">
                    <Split parts={card.name} />
                  </h3>
                  <p className="k-np-card__text">{card.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="k-dark k-np-proof" aria-labelledby="np-proof">
        <div className="k-wrap">
          <p className="k-lead k-mute">{proof.kicker}</p>
          <h2 className={page.case ? "k-np-proof__name" : "k-np-giant"} id="np-proof">
            <Split parts={proof.name} />
          </h2>
          {page.case && (
            <img
              className="k-np-proof__img"
              src={page.caseImage}
              alt={proof.alt}
              width="1280"
              height="800"
              loading="lazy"
              decoding="async"
            />
          )}
          <p className="k-lead k-np-proof__text">{proof.text}</p>
          {page.case && (
            <>
              <p className="k-lab k-mute">{proof.tags}</p>
              <Link className="k-link k-np-proof__link" to={getLocalizedPath(page.caseLink, locale)}>
                {proof.link} <span aria-hidden="true">→</span>
              </Link>
            </>
          )}
        </div>
      </section>

      <section className="k-np-poster k-np-after" aria-labelledby="np-after">
        <div className="k-wrap">
          <You label={you}>{page.after.you}</You>
          <h2 className="k-np-giant" id="np-after">
            <Split parts={page.after.answer.map((part, i) => (i === 0 ? `${part} ` : part))} />
          </h2>
          <ol className="k-np-flow">
            {page.after.flow.map(([label, text], i) => (
              <li key={label} className={i === 2 ? "is-hot" : undefined}>
                <span className="k-np-flow__label">{label}</span>
                <span className="k-np-flow__text">{text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="k-np-poster" aria-labelledby="np-steps">
        <div className="k-wrap">
          <You label={you}>
            <span id="np-steps">{page.steps.you}</span>
          </You>
          <ol className="k-np-steps">
            {page.steps.items.map(([word, text], i) => (
              <li key={word}>
                <span className="k-np-steps__num">0{i + 1}</span>
                <span className="k-np-steps__word">{word}</span>
                <span className="k-np-steps__text k-mute">{text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="k-np-about" aria-labelledby="np-about">
        <div className="k-wrap k-np-about__grid">
          <img
            className="k-np-about__img"
            src="/optimized/about/avz-profile.webp"
            alt={page.about.portraitAlt}
            width="516"
            height="516"
            loading="lazy"
            decoding="async"
          />
          <div>
            <p className="k-lead k-mute">{page.about.kicker}</p>
            <h2 className="k-np-about__line" id="np-about">
              <Split parts={page.about.line.map((part, i) => (i === 0 ? `${part} ` : part))} />
            </h2>
            <p className="k-mute k-np-about__text">{page.about.text}</p>
          </div>
        </div>
      </section>

      <section className="k-np-faq" aria-labelledby="np-faq">
        <div className="k-wrap">
          <h2 className="k-title" id="np-faq">
            {page.faq.title}
          </h2>
          <div className="k-np-faq__list">
            {page.faq.items.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p className="k-mute">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="k-dark k-np-talk" id="talk" aria-labelledby="np-talk">
        <div className="k-wrap">
          <You label={me}>
            <span id="np-talk">{page.contact.me}</span>
          </You>
          <form className="k-np-form" onSubmit={submit} noValidate>
            <p className="k-lab k-mute">{page.contact.legend}</p>
            <TopicPicker
              legend={page.contact.legend}
              name="topic"
              options={page.contact.topics}
              value={topics}
              onChange={setTopics}
            />
            <div className="k-fields">
              <label className="k-field">
                <span>{c.name}</span>
                <input name="name" autoComplete="name" required {...bind("name")} />
              </label>
              <label className="k-field">
                <span>{c.email}</span>
                <input name="email" type="email" autoComplete="email" required {...bind("email")} />
              </label>
              <label className="k-field k-field--wide">
                <span>{c.message}</span>
                <textarea name="message" rows="2" {...bind("message")} />
              </label>
            </div>
            <button className="k-btn k-btn--big" type="submit" disabled={status === "sending"}>
              {page.contact.send} <span aria-hidden="true">→</span>
            </button>
            <p className="k-mute k-np-form__note">
              {c.promise} {c.privacyNote}{" "}
              <Link className="k-invite__privacy" to={getLocalizedPath("/privacy", locale)}>
                {c.privacyLink}
              </Link>
            </p>
            <p className="k-invite__status" role="status">
              {message}
            </p>
            <p className="k-mute k-np-form__note">
              {c.mail} <a href="mailto:hello@avzkitchen.com">hello@avzkitchen.com</a>
            </p>
          </form>
        </div>
        <p className="k-np-wordmark" aria-hidden="true">
          let&apos;s cook!
        </p>
      </section>
    </div>
  );
};

NichePage.propTypes = {
  slug: PropTypes.string.isRequired,
  locale: PropTypes.oneOf(["en", "de"]),
};

export default NichePage;
