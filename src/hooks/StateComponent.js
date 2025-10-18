import React, { useState, useEffect } from 'react';
import axios from 'axios';

const StateComponent = () => {
  return (
    <>
      <h1>useState</h1>
      {<Counter />}
      {<RenderCounter />}
    </>
  )
}


//% useState()
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>Clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me</button>
    </div>
  );
}


//% useState come oggetto
function RenderCounter() {
    const [state, setState] = useState({
        count: 0,
        name: 'RenderCounter',
    });
    const incrementCount = () => {
        setState(prevState => ({
            ...prevState,
            count: prevState.count + 1,
        }));
    };
    return (
        <div>
            <p>{state.name} clicked {state.count} times</p>
            <button onClick={incrementCount}>
                Click me
            </button>
        </div>
    );
}


export default StateComponent;