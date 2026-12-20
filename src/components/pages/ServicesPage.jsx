import PropTypes from "prop-types";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import TopicPicker from "../contactSection/TopicPicker";
import { useEnquiryForm } from "../contactSection/useEnquiryForm";
import { getProjectBySlug } from "../../data/projects";
import { getLocalizedPath } from "../../i18n/content";
import { getCopy } from "../../i18n/kitchen";
import Faq from "../faq/Faq";
import "../contactSection/contact.css";
import "./services.css";
import PageHero from "../layout/PageHero";
import ServicePosters from "../serviceSection/ServicePosters";
import WhatIDo from "../whatIDo/WhatIDo";

/*
 * Services, led by the entry offer: the Kitchen Table UX Audit.
 * Then what you get, how it works, one proof dish, the other services,
 * the tech stack, questions and a booking form.
 */
const ServicesPage = ({ locale = "en" }) => {
  const t = getCopy(locale).services;
  const c = getCopy(locale).contact;
  const seo = getCopy(locale).seo.services;
  const proof = getProjectBySlug("naturgut");
  const { bind, topics, setTopics, status, submit } = useEnquiryForm([t.bookTopics[0].value]);
  const message = { invalid: c.invalid, sending: c.sending, sent: c.success, error: c.error }[status] || "";
  const canonical = `https://avzkitchen.com${locale === "de" ? "/de" : ""}/services`;

  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta
          name="description"
          content={seo.description}
        />
        <link rel="canonical" href={canonical} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Kitchen Table UX Audit",
            serviceType: "UX audit",
            provider: { "@type": "Person", name: "Angelica Valenzuela", url: "https://avzkitchen.com" },
            areaServed: ["Germany", "Austria", "Switzerland", "Europe"],
            url: canonical,
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: t.faq.map(([question, answer]) => ({
              "@type": "Question",
              name: question,
              acceptedAnswer: { "@type": "Answer", text: answer },
            })),
          })}
        </script>
      </Helmet>

      <PageHero
        id="svc"
        back={{ to: getLocalizedPath("/", locale), label: t.back }}
        eyebrow={t.pageTags.split(" · ")}
        lead={t.pageTitle[0]}
        subject={t.pageTitle[1]}
        srTitle={t.pageSr}
        note={t.pageNote}
      >
        <WhatIDo locale={locale} onPage className="k-svc-wid" />
      </PageHero>

      <ServicePosters locale={locale} auditId="svc-audit" />

      <section className="k-wrap k-svc-audit" id="svc-audit" aria-labelledby="svc-audit-h">
        <p className="k-svc-audit__tags">{t.tags}</p>
        <h2 className="k-title" id="svc-audit-h">
          {t.title.reduce((all, part) => (all.endsWith("-") ? all + part : `${all} ${part}`))}
        </h2>
        <p className="k-svc-audit__note k-accent">{t.note}</p>
        <p className="k-svc-intro">{t.intro}</p>
        <dl className="k-svc-facts">
          {t.facts.map(([term, value]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="k-wrap k-svc-block" aria-labelledby="svc-get">
        <h2 className="k-title" id="svc-get">
          {t.getTitle}
        </h2>
        <ul className="k-svc-get">
          {t.get.map(([title, text]) => (
            <li className="k-box" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="k-wrap k-svc-block" aria-labelledby="svc-steps">
        <h2 className="k-title" id="svc-steps">
          {t.stepsTitle}
        </h2>
        <ol className="k-svc-steps">
          {t.steps.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {proof && (
        <section className="k-wrap k-svc-block" aria-labelledby="svc-proof">
          <div className="k-svc-proof">
            <div className="k-svc-proof__img">
              <img src={proof.image} alt={proof.imageAlt} width="800" height="1000" loading="lazy" decoding="async" />
            </div>
            <div>
              <p className="k-mute">{t.proofKicker}</p>
              <h2 className="k-title" id="svc-proof">
                {proof.title.toUpperCase()}
              </h2>
              <p className="k-lead k-mute">{t.proofText}</p>
              <Link to={getLocalizedPath(`/work/${proof.slug}`, locale)} className="k-link">
                {getCopy(locale).dishes.view} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="k-wrap k-svc-block" aria-labelledby="svc-more">
        <h2 className="k-title" id="svc-more">
          {t.moreTitle}
        </h2>
        <div className="k-svc-more">
          {t.more.map(([title, text]) => (
            <a href="#book" className="k-box" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="k-svc-more__go">
                {t.ask} <span aria-hidden="true">→</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="k-wrap k-svc-block" aria-labelledby="svc-pantry">
        <div className="k-svc-pantry">
          <h2 className="k-title" id="svc-pantry">
            {t.pantryTitle}
            <span className="k-sr">{t.pantrySr}</span>
          </h2>
          <p className="k-mute">{t.pantryText}</p>
          <ul>
            {t.pantry.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="k-wrap k-svc-block k-svc-block--last" aria-labelledby="svc-faq">
        <Faq id="svc-faq" title={t.faqTitle} items={t.faq} />
      </section>

      <section className="k-sec k-dark k-contact" id="book" aria-labelledby="book-h">
        <div className="k-wrap">
          <div className="k-invite">
            <h2 className="k-title" id="book-h">
              {c.title}
            </h2>
            <p className="k-lead k-mute">{t.bookIntro}</p>
            <form className="k-invite__form" onSubmit={submit} noValidate>
              <TopicPicker
                legend={c.legend}
                name="service"
                options={t.bookTopics}
                value={topics}
                onChange={setTopics}
                multiple={false}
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
                  <span>{t.bookLink}</span>
                  <input name="website" type="url" inputMode="url" autoComplete="url" {...bind("website")} />
                </label>
              </div>
              <button className="k-btn k-btn--big" type="submit" disabled={status === "sending"}>
                {t.bookSend} <span aria-hidden="true">→</span>
              </button>
              <p className="k-invite__status" role="status">
                {message}
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

ServicesPage.propTypes = { locale: PropTypes.oneOf(["en", "de"]) };

export default ServicesPage;
