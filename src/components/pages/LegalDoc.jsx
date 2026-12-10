import PropTypes from "prop-types";
import { Helmet } from "react-helmet";
import PageHero from "../layout/PageHero";
import { getLocalizedPath } from "../../i18n/content";
import { getLegal } from "../../i18n/legal";
import { ADDRESS as STREET, BUSINESS_NAME, COUNTRY, EMAIL, LEGAL_NAME, VAT_ID } from "../../data/site";
import "./legal.css";

const fillLegal = (text) =>
  text
    .replace(/\{name\}/g, LEGAL_NAME)
    .replace(/\{business\}/g, BUSINESS_NAME)
    .replace(/\{email\}/g, EMAIL)
    .replace(/\{vat\}/g, VAT_ID);

/* {address} expands to several lines; everything else is plain text. */
const Lines = ({ text, address }) =>
  text === "{address}" ? address.map((line) => <span key={line}>{line}</span>) : <span>{fillLegal(text)}</span>;

Lines.propTypes = { text: PropTypes.string.isRequired, address: PropTypes.arrayOf(PropTypes.string).isRequired };

const Block = ({ block, lines, address }) => {
  if (Array.isArray(block)) {
    return (
      <ul>
        {block.map((item) => (
          <li key={item}>{item.includes("{address}") ? address.join(", ") : fillLegal(item)}</li>
        ))}
      </ul>
    );
  }
  if (lines) return <Lines text={block} address={address} />;
  return <p>{block.includes("{address}") ? fillLegal(block).replace("{address}", address.join(", ")) : fillLegal(block)}</p>;
};

Block.propTypes = { block: PropTypes.oneOfType([PropTypes.string, PropTypes.arrayOf(PropTypes.string)]).isRequired, lines: PropTypes.bool, address: PropTypes.arrayOf(PropTypes.string).isRequired };

/* Impressum and privacy policy: same hero, then numbered plain sections. */
const LegalDoc = ({ kind, locale = "en" }) => {
  const legal = getLegal(locale);
  const address = [...STREET, COUNTRY[locale] || COUNTRY.en];
  const t = legal[kind];
  const path = kind === "impressum" ? "/impressum" : "/privacy";

  return (
    <>
      <Helmet>
        <title>{t.seoTitle}</title>
        <meta name="description" content={t.seoDescription} />
        <link rel="canonical" href={`https://avzkitchen.com${getLocalizedPath(path, locale)}`} />
        <link rel="alternate" hrefLang="de" href={`https://avzkitchen.com/de${path}`} />
        <link rel="alternate" hrefLang="en" href={`https://avzkitchen.com${path}`} />
      </Helmet>
      <PageHero id={kind} eyebrow={t.eyebrow} lead={t.lead || undefined} subject={t.subject} intro={t.intro} />
      <article className="k-wrap k-legal">
        {t.sections.map((section) => (
          <section key={section.h} className="k-legal__sec">
            <h2 className="k-lab k-accent">{section.h}</h2>
            <div className={section.lines ? "k-legal__lines" : undefined}>
              {section.body.map((block, i) => (
                <Block key={i} block={block} lines={section.lines} address={address} />
              ))}
            </div>
          </section>
        ))}
        <p className="k-legal__updated k-mute">
          {legal.updated}
          {legal.bindingNote && ` · ${legal.bindingNote}`}
        </p>
      </article>
    </>
  );
};

LegalDoc.propTypes = { kind: PropTypes.oneOf(["impressum", "privacy"]).isRequired, locale: PropTypes.oneOf(["en", "de"]) };

export default LegalDoc;
