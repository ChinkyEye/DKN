// ImageUpload.js
import React from 'react';

function ImageUpload({ label, onUpload }) {
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    onUpload(file);
  };

  return (
    <div>
      <label>{label}:</label>
      <input type="file" accept="image/*" onChange={handleFileChange} />
    </div>
  );
}

export default ImageUpload;
