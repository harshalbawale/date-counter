import React, { useState } from 'react';
import logo from './logo.svg';
import './App.css';

function App() {

  return (
    <div className="App">
      <Counter />
    </div>
  );
}

function Counter() {
  const [count, setCount] = useState(0);
  const [steps, setSteps] = useState(1);

  const date = new Date();
  date.setDate(date.getDate() + count);
  return (
    <>
      <div>
        <button onClick={() => setSteps(c => c - 1)}>-</button>
        <span>steps : {steps} </span>
        <button onClick={() => setSteps(c => c + 1)}>+</button>
      </div>

      <div>
        <button onClick={() => setCount(c => c - steps)}>-</button>
        <span>count : {count} </span>
        <button onClick={() => setCount(c => c + steps)}>+</button>
      </div>

      <p>
        <span>{count === 0 ? "Today is " : count > 0 ? `After ${count} Days is` : `${Math.abs(count)} Days ago was`}</span>
        <span> : {date.toDateString()}</span>
      </p>
    </>

  );
}
export default App;
