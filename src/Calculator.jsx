import React, { useState } from 'react';
import BackButton from './BackButton';

export default function Calculator({ onBack }) {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [result, setResult] = useState(null);

  return (
    <div>
      <h2>Simple Calculator</h2>
      
      <input type="number" value={num1} onChange={(e) => setNum1(e.target.value)} />
      <input type="number" value={num2} onChange={(e) => setNum2(e.target.value)} />
      <br /><br />
      
      <button onClick={() => setResult(Number(num1) + Number(num2))}>Add (+)</button>
      <button onClick={() => setResult(Number(num1) - Number(num2))}>Subtract (-)</button>
      <button onClick={() => setResult(Number(num1) * Number(num2))}>Multiply (*)</button>
      <button onClick={() => setResult(Number(num1) / Number(num2))}>Divide (/)</button>

      {result !== null && <p><strong>Result: {result}</strong></p>}

      <BackButton onBack={onBack} />
    </div>
  );
}