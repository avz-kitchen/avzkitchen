import PropTypes from "prop-types";

/* The menu button icon: an artichoke drawn as three rows of leaf scales
   with a green stem. Open, two leaves cross into an X. It swaps without
   animation (no motion in the navigation). */
const row = (y, n, w = 5.2, h = 5.5) => {
  const x0 = 14 - (n * w) / 2;
  let d = `M${x0.toFixed(1)} ${y}`;
  for (let i = 0; i < n; i += 1) {
    const x = x0 + i * w;
    d += ` Q${x.toFixed(1)} ${(y - h * 0.75).toFixed(1)} ${(x + w / 2).toFixed(1)} ${y - h} Q${(x + w).toFixed(1)} ${(y - h * 0.75).toFixed(1)} ${(x + w).toFixed(1)} ${y}`;
  }
  return d;
};

const ROWS = [row(9, 2), row(14.5, 3), row(20, 2)];
const LEAF = "M0 9 C 3.2 4, 3.2 -4, 0 -9 C -3.2 -4, -3.2 4, 0 9 Z";

const MenuIcon = ({ open = false }) => (
  <svg className="k-menuicon" viewBox="0 0 28 28" width="28" height="28" aria-hidden="true" focusable="false">
    {open ? (
      <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" transform="translate(14 14)">
        <path d={LEAF} transform="rotate(45)" />
        <path d={LEAF} transform="rotate(-45)" />
      </g>
    ) : (
      <>
        <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          {ROWS.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        <path d="M14 21v4" stroke="var(--k-leaf)" strokeWidth="1.7" strokeLinecap="round" />
      </>
    )}
  </svg>
);

MenuIcon.propTypes = { open: PropTypes.bool };

export default MenuIcon;
