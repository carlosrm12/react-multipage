import React, { useState } from 'react';
import Calculator from './Calculator';
import Adder from './Adder';
import PokemonSearch from './PokemonSearch';

export default function App() {
  // 'main' is the default view. Other options: 'calc', 'adder', 'pokemon'
  const [currentView, setCurrentView] = useState('main');

  // Helper function to return to the main page
  const goHome = () => setCurrentView('main');

  return (
    <div>
      {/* If currentView is 'main', show the 3 buttons */}
      {currentView === 'main' && (
        <div>
          <h1>Welcome to the Main Page</h1>
          <p>Select an app to open:</p>
          <ul>
            <li>
              <button onClick={() => setCurrentView('calc')}>Open Calculator</button>
            </li>
            <br />
            <li>
              <button onClick={() => setCurrentView('adder')}>Open Adder</button>
            </li>
            <br />
            <li>
              <button onClick={() => setCurrentView('pokemon')}>Open Pokemon Search</button>
            </li>
          </ul>
        </div>
      )}

      {/* Conditional Rendering: Only show the component that matches the currentView */}
      {currentView === 'calc' && <Calculator onBack={goHome} />}
      
      {currentView === 'adder' && <Adder onBack={goHome} />}
      
      {currentView === 'pokemon' && <PokemonSearch onBack={goHome} />}
    </div>
  );
}