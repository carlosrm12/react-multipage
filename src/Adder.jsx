import React, { useState } from 'react';
import BackButton from './BackButton';

export default function Adder({ onBack }) {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [result, setResult] = useState(null);

  const handleCalculate = () => {
    setResult(Number(num1) + Number(num2));
  };

  return (
    <div>
      <h2>Simple Adder</h2>
      
      <label>Number 1: </label>
      <input 
        type="number" 
        value={num1} 
        onChange={(e) => setNum1(e.target.value)} 
      />
      <br /><br />
      
      <label>Number 2: </label>
      <input 
        type="number" 
        value={num2} 
        onChange={(e) => setNum2(e.target.value)} 
      />
      <br /><br />
      
      <button onClick={handleCalculate}>Calculate</button>
      
      {result !== null && (
        <p><strong>Result: {result}</strong></p>
      )}

      <BackButton onBack={onBack} />
    </div>
  );
}