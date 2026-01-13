// TextArea.js
import React from 'react';

function TextArea({ label, placeholder, value, onChange }) {
  return (
    <div>
      <label>{label}:</label>
      <textarea placeholder={placeholder} value={value} onChange={onChange} />
    </div>
  );
}

export default TextArea;
