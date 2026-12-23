import React, { useContext } from "react";
import { CounterContext } from "./CounterContext";

const A = () => {
  const { state, dispatch } = useContext(CounterContext);
  return (
    <div>
      <h3>count {state.count}</h3>
      <button onClick={() => dispatch({ type: "INCREMENT", value: 1 })}>
        increase count
      </button>
      <button onClick={() => dispatch({ type: "DECREMENT", value: 1 })}>
        decrease count
      </button>
      <button onClick={() => dispatch({ type: "RESET", value: 0 })}>
        reset
      </button>
    </div>
  );
};

export default A;
