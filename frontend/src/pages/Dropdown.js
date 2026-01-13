// Dropdown.js
import React from 'react';

function Dropdown({ label, options, selectedOption, onSelect }) {
  return (
    <div>
      <label>{label}:</label>
      <select
        multiple
        value={selectedOption}
        onChange={(e) => {
          const selected = Array.from(e.target.selectedOptions, (option) => option.value);
          onSelect(selected);
        }}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Dropdown;
