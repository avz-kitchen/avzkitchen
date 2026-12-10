import { useState } from "react";
import PropTypes from "prop-types";
import { Helmet } from "react-helmet";
import PageHero from "../layout/PageHero";
import DishCard from "../project/DishCard";
import TopicPicker from "../contactSection/TopicPicker";
import { getSignatureDishes } from "../../data/projects";
import "../contactSection/contact.css";
import "./styleguide.css";

/*
 * Living style guide: every token and shared component on one page,
 * rendered with the real components. Not linked and not indexed.
 * Rules are in docs/DESIGN-SYSTEM.md.
 */
const COLOURS = [
  ["--k-bg", "cream", "page background"],
  ["--k-ink", "plum-charcoal", "text, dark sections, filled button"],
  ["--k-mute", "warm slate", "secondary text on cream"],
  ["--k-wine", "wine", "the one accent on cream"],
  ["--k-ember", "ember", "the one accent on plum"],
  ["--k-leaf", "leaf", "the artichoke only"],
  ["--k-soft", "soft", "image placeholders"],
  ["--k-box", "box", "boxes and FAQ rows"],
];

const TYPE = [
  ["k-display", "Display", "--k-display · 200 + 600 · one per page, in the hero", <><span className="k-display__lead">all </span><span className="k-display__subject">dishes</span></>],
  ["k-title", "Section title", "--k-title · 200 · lowercase · every h2", "signature dishes"],
  ["k-lead", "Lead", "--k-lead · 300 · the intro under a title", "Peel the layers, find the heart, build it in React."],
  ["sg-h3", "Card name", "--k-h3 · 400 · cards and rows", "NATURGUT"],
  ["sg-body", "Body", "--k-body · 300 · paragraphs", "I design and build digital products: websites, online shops and web apps."],
  ["k-lab", "Label", "--k-label · 500 · uppercase · facts, eyebrows, back links", "Made with"],
];

const SPACE = ["--k-s1", "--k-s2", "--k-s3", "--k-s4", "--k-s5", "--k-s6", "--k-s7"];

const Block = ({ title, children }) => (
  <section className="k-wrap sg-block">
    <h2 className="k-lab k-accent">{title}</h2>
    {children}
  </section>
);

Block.propTypes = { title: PropTypes.string.isRequired, children: PropTypes.node };

const StyleGuide = () => {
  const [topics, setTopics] = useState(["Website"]);
  const dishes = getSignatureDishes();

  return (
    <>
      <Helmet>
        <title>Style guide | AVZ kitchen</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <PageHero
        id="sg"
        back={{ to: "/", label: "Home" }}
        aside="Design system"
        eyebrow={["Tokens", "Type", "Components"]}
        lead="kitchen"
        subject="system"
        note="One palette, one typeface, one of each component."
        intro="Every page hero, title, button and card on the site comes from this page."
        introMute="Change a token once, and it changes everywhere."
      />

      <Block title="Colour">
        <ul className="sg-swatches">
          {COLOURS.map(([token, name, use]) => (
            <li key={token}>
              <span className="sg-swatch" style={{ background: `var(${token})` }} />
              <b>{name}</b>
              <code>{token}</code>
              <span className="k-mute">{use}</span>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Type">
        <div className="sg-type">
          {TYPE.map(([cls, name, spec, sample]) => (
            <div key={name} className="sg-type__row">
              <div>
                <b>{name}</b>
                <code>{spec}</code>
              </div>
              <p className={cls}>{sample}</p>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Space">
        <ul className="sg-space">
          {SPACE.map((token) => (
            <li key={token}>
              <span style={{ width: `var(${token})` }} />
              <code>{token}</code>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Actions">
        <div className="sg-row">
          <button type="button" className="k-btn k-btn--fill">
            Let&apos;s cook <span aria-hidden="true">→</span>
          </button>
          <button type="button" className="k-btn">
            Read my story <span aria-hidden="true">→</span>
          </button>
          <a className="k-link" href="#sg">
            All dishes <span aria-hidden="true">→</span>
          </a>
          <a className="k-lab k-link" href="#sg">
            <span aria-hidden="true">←</span> All dishes
          </a>
        </div>
        <p className="k-mute sg-note">
          Filled pill = the one main action per view. Outline pill = a second action. Text link with an arrow = everything else.
        </p>
      </Block>

      <Block title="Card">
        <div className="k-cards">
          {dishes.map((project) => (
            <DishCard key={project.slug} project={project} />
          ))}
        </div>
      </Block>

      <section className="k-dark sg-dark">
        <div className="k-wrap">
          <h2 className="k-lab k-accent">On plum</h2>
          <p className="k-title">let&apos;s cook</p>
          <p className="k-lead k-mute">Same type and components. The accent switches from wine to ember.</p>
          <div className="sg-form">
            <TopicPicker
              legend="Topic picker"
              name="sg-topic"
              options={[
                { value: "Website", label: "website" },
                { value: "Online shop", label: "online shop" },
                { value: "Web app", label: "web app" },
              ]}
              value={topics}
              onChange={setTopics}
            />
            <label className="k-field">
              <span>Field</span>
              <input name="sg-name" placeholder="Underline only" />
            </label>
          </div>
          <button type="button" className="k-btn k-btn--big">
            Send <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>
    </>
  );
};

export default StyleGuide;
