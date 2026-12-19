import PropTypes from "prop-types";
import "./faq.css";

/* The one FAQ: a light title, then questions that open on tap.
   Used on the service pages; drop it inside any section with a k-wrap. */
const Faq = ({ id, title, items }) => (
  <div className="k-faq">
    <h2 className="k-title" id={id}>
      {title}
    </h2>
    <div className="k-faq__list">
      {items.map(([question, answer]) => (
        <details key={question}>
          <summary>{question}</summary>
          <p className="k-mute">{answer}</p>
        </details>
      ))}
    </div>
  </div>
);

Faq.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  items: PropTypes.arrayOf(PropTypes.arrayOf(PropTypes.string)).isRequired,
};

export default Faq;
