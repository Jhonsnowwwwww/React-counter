React Counter (Vite)
A minimal React counter app using Vite with HMR. It demonstrates state management with the useState hook.

Quick Start
Install dependencies:
npm install or yarn install
Run the dev server:
npm run dev or yarn dev
Open http://localhost:5173
Concept: useState
useState lets a function component have internal state.
Returns an array: [state, setState].
Updating state triggers a re-render to reflect changes.
Example:

jsx
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(c => c - 1)}>-</button>
      <button onClick={() => setCount(c => c + 1)}>+</button>
    </div>
  );
}
Project Structure (optional)
src/App.jsx – Counter usage
src/components/Counter.jsx – Reusable counter (optional)
vite.config.js – Vite config
