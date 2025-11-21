import React, { useState } from 'react';
import './App.css';


const App = () => {
  const [count, setCount] = useState(0);

  function increaseNum() {
    setCount(prev => prev + 1);
  }

  function decreaseNum() {
    setCount(prev => prev - 1);
  }

  function incByFive() {
    setCount(prev => prev + 5);
  }

  return (
    <div className="counter-root">
      <div className="counter-card" role="region" aria-label="counter">
        <h1 className="counter-title" aria-live="polite">{count}</h1>
        <p className="counter-sub">Simple React counter</p>
        <div className="btn-row">
          <button className="btn increment" onClick={increaseNum}>Increase</button>
          <button className="btn decrement" onClick={decreaseNum}>Decrease</button>
          <button className="btn reset" onClick={incByFive}>Jump by 5</button>
        </div>
      </div>
    </div>
  );
};

export default App;