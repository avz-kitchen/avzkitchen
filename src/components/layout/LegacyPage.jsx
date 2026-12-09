import PropTypes from "prop-types";

/*
 * Wraps pages that still use the old SCSS so their global rules stay
 * scoped to them. Remove the wrapper once a page is redesigned.
 */
const LegacyPage = ({ children }) => <div className="legacy-page legacy-wrapper">{children}</div>;

LegacyPage.propTypes = { children: PropTypes.node };

export default LegacyPage;
