import React, { useReducer } from "react";

// Reducer Function
const reducer = (state, action) => {
  switch (action.type) {
    case "INCREMENT":
      return state + 1;

    case "DECREMENT":
      return state - 1;

    case "RESET":
      return 0;

    default:
      return state;
  }
};

const CounterUseReducer = () => {
  // Initial State = 0
  const [state, dispatch] = useReducer(reducer, 0);

  return (
    <div>
      <h1>Counter: {state}</h1>

      <button onClick={() => dispatch({ type: "INCREMENT" })}>Increment</button>

      <button onClick={() => dispatch({ type: "DECREMENT" })}>Decrement</button>

      <button onClick={() => dispatch({ type: "RESET" })}>Reset</button>
    </div>
  );
};

export default CounterUseReducer;
