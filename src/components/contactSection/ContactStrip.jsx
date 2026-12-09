import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { getLocalizedPath } from "../../i18n/content";
import { getCopy } from "../../i18n/kitchen";
import "./contact.css";

/* Short plum invitation at the end of the dishes and dish pages. */
const ContactStrip = ({ locale = "en", text }) => {
  const t = getCopy(locale).contact;
  return (
    <section className="k-sec k-dark" aria-labelledby="strip-h">
      <div className="k-wrap k-strip">
        <div>
          <h2 className="k-title" id="strip-h">
            {t.title}
          </h2>
          <p className="k-lead k-mute">{text || t.strip}</p>
        </div>
        <div>
          <Link to={`${getLocalizedPath("/", locale)}#contact`} className="k-btn k-btn--big">
            {getCopy(locale).nav.cta} <span aria-hidden="true">→</span>
          </Link>
          <p className="k-strip__mail k-mute">
            {t.mail} <a href="mailto:hello@avzkitchen.com">hello@avzkitchen.com</a>
          </p>
        </div>
      </div>
    </section>
  );
};

ContactStrip.propTypes = { locale: PropTypes.oneOf(["en", "de"]), text: PropTypes.string };

export default ContactStrip;
