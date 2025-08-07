import React from 'react';
import LetterheadGenerator from './components/features/LetterheadGenerator';
import './App.css';

const App: React.FC = () => {
  return (
    <div className="App">
      <div className="print-content">
        <LetterheadGenerator />
      </div>
    </div>
  );
};

export default App;
