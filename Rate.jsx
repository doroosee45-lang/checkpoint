import React from "react";
import "./Rate.css";

/**
 * Rate component simple (0-5).
 * Props:
 * - value: number
 * - onChange: function(newValue)
 * - readOnly: boolean
 *
 * Implementation: affichage d'étoiles (unicode). Si readOnly, pas d'événements.
 */

const Rate = ({ value = 0, onChange = () => {}, readOnly = false }) => {
  const stars = [1, 2, 3, 4, 5];

  const handleClick = (v) => {
    if (readOnly) return;
    onChange(v);
  };

  return (
    <div className="rate">
      {stars.map((s) => (
        <span
          key={s}
          className={`star ${s <= Math.round(value) ? "filled" : ""}`}
          onClick={() => handleClick(s)}
          role={readOnly ? "img" : "button"}
          aria-label={`Rate ${s}`}
        >
          ★
        </span>
      ))}
    </div>
  );
};

export default Rate;
