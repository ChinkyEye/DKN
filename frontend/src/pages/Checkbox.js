// Checkbox.js
import React from 'react';

function Checkbox({ label, checked, onChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
      <input type="checkbox" checked={checked} onChange={onChange} />
      <label style={{ marginLeft: '8px' }}>{label}</label>
    </div>
  );
}

export default Checkbox;
