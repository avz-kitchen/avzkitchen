import { Fragment } from "react";
import PropTypes from "prop-types";

/* "UX audit / website / online shop": a slash-separated picker.
   Checkboxes for "pick any", radios for "pick one". */
const TopicPicker = ({ legend, name, options, value, onChange, multiple = true }) => {
  const toggle = (option) => {
    if (!multiple) return onChange([option]);
    return onChange(value.includes(option) ? value.filter((item) => item !== option) : [...value, option]);
  };

  return (
    <fieldset className="k-picks">
      <legend className="k-sr">{legend}</legend>
      {options.map((option, i) => (
        <Fragment key={option.value}>
          {i > 0 && <i aria-hidden="true">/</i>}
          <label>
            <input
              type={multiple ? "checkbox" : "radio"}
              name={name}
              value={option.value}
              checked={value.includes(option.value)}
              onChange={() => toggle(option.value)}
            />
            <span>{option.label}</span>
          </label>
        </Fragment>
      ))}
    </fieldset>
  );
};

TopicPicker.propTypes = {
  legend: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  options: PropTypes.arrayOf(PropTypes.shape({ value: PropTypes.string, label: PropTypes.string })).isRequired,
  value: PropTypes.arrayOf(PropTypes.string).isRequired,
  onChange: PropTypes.func.isRequired,
  multiple: PropTypes.bool,
};

export default TopicPicker;
