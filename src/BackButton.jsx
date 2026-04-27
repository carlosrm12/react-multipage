import React from 'react';

export default function BackButton({ onBack }) {
  return (
    <div>
      <br />
      <button onClick={onBack}>Go Back to Main Page</button>
    </div>
  );
}