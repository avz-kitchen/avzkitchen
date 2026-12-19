import PropTypes from "prop-types";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { getLocalizedPath } from "../../i18n/content";
import TopicPicker from "./TopicPicker";
import Bloom from "../brand/Bloom";
import { useEnquiryForm } from "./useEnquiryForm";
import { getCopy } from "../../i18n/kitchen";
import "./contact.css";
import { BOOKING_URL } from "../../data/site";

/*
 * "let's cook": the invitation. Centred title, slash topic picker,
 * underline fields, one button. Used at the end of the homepage and the
 * service landing pages and, with asPage, as the /contact page.
 */
const ContactSection = ({ locale = "en", asPage = false, overrides = null }) => {
  /* a page can swap the topics or wording, e.g. the niche pages ("Sie" on local ones) */
  const t = { ...getCopy(locale).contact, ...(overrides || {}) };
  const { bind, topics, setTopics, status, submit } = useEnquiryForm([t.topics[0].value]);
  const message = { invalid: t.invalid, sending: t.sending, sent: t.success, error: t.error }[status] || "";

  return (
    <section className="k-sec k-dark k-contact" id="contact" aria-labelledby="contact-h">
      {asPage && (
        <Helmet>
          <title>Contact | AVZ kitchen | Websites, shops and web apps</title>
          <meta
            name="description"
            content="Tell AVZ kitchen about your website, shop or web app. A free 30-minute call with Angelica Valenzuela, UX designer and React developer."
          />
          <link rel="canonical" href={`https://avzkitchen.com${locale === "de" ? "/de" : ""}/contact`} />
        </Helmet>
      )}
      <div className="k-wrap">
        <div className="k-invite">
          {asPage ? (
            <h1 className="k-display" id="contact-h">
              <span className="k-display__lead">{t.pageTitle[0]} </span>
              <span className="k-display__subject">{t.pageTitle[1]}</span>
              <span className="k-sr">{t.titleSr}</span>
            </h1>
          ) : (
            <h2 className="k-title" id="contact-h">
              {t.title}
              <span className="k-sr">{t.titleSr}</span>
            </h2>
          )}
          <p className="k-lead k-mute">{t.intro}</p>

          <form className="k-invite__form" onSubmit={submit} noValidate>
            <TopicPicker legend={t.legend} name="topic" options={t.topics} value={topics} onChange={setTopics} />
            <div className="k-fields">
              <label className="k-field">
                <span>{t.name}</span>
                <input name="name" autoComplete="name" required {...bind("name")} />
              </label>
              <label className="k-field">
                <span>{t.business}</span>
                <input name="business" autoComplete="organization" {...bind("business")} />
              </label>
              <label className="k-field">
                <span>{t.email}</span>
                <input name="email" type="email" autoComplete="email" required {...bind("email")} />
              </label>
              <label className="k-field">
                <span>{t.website}</span>
                <input name="website" type="url" inputMode="url" autoComplete="url" {...bind("website")} />
              </label>
              <label className="k-field k-field--wide">
                <span>{t.message}</span>
                <textarea name="message" rows="2" {...bind("message")} />
              </label>
            </div>
            <p className="k-invite__offer k-mute">{t.offer}</p>
            <div className="k-invite__send">
              <button className="k-btn k-btn--big" type="submit" disabled={status === "sending"}>
                {t.send} <span aria-hidden="true">→</span>
              </button>
              <p className="k-mute">
                {t.promise} {t.privacyNote}{" "}
                <Link className="k-invite__privacy" to={getLocalizedPath("/privacy", locale)}>
                  {t.privacyLink}
                </Link>
                {BOOKING_URL && (
                  <>
                    {" "}
                    <a className="k-link" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                      {t.book} <span aria-hidden="true">↗</span>
                    </a>
                  </>
                )}
              </p>
            </div>
            <p className="k-invite__status" role="status">
              {message}
            </p>
          </form>

          <p className="k-invite__mail k-mute">
            {t.mail} <a href="mailto:hello@avzkitchen.com">hello@avzkitchen.com</a>
          </p>
        </div>
        {!asPage && <Bloom />}
      </div>
    </section>
  );
};

ContactSection.propTypes = {
  locale: PropTypes.oneOf(["en", "de"]),
  asPage: PropTypes.bool,
  overrides: PropTypes.object,
};

export default ContactSection;
