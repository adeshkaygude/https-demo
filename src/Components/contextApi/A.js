import React, { useContext } from "react";
import { CounterContext } from "./CounterContext";

const A = () => {
  const { count, increment, decrement, reset } = useContext(CounterContext);
  return (
    <div>
      <h3>count {count}</h3>
      <button onClick={() => increment(5)}>increase count </button>
      <button onClick={() => decrement(5)}>increase count </button>
      <button onClick={() => reset()}>reset </button>
    </div>
  );
};

export default A;
