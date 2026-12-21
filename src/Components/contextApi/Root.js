import React, { useState } from "react";
import { CounterContext } from "./CounterContext";
import A from "./A";
import C from "./C";
import B from "./B";

const Root = () => {
  const [count, setCount] = useState(0);
  const increment = (value = 1) => setCount(count + value);
  const decrement = (value = 1) => setCount(count - value);
  const reset = (value = 0) => setCount(0);
  return (
    <div>
      <h3>Root element </h3>
      <CounterContext value={{ count, increment, decrement, reset }}>
        <A />
        <B />
        <C />
      </CounterContext>
    </div>
  );
};

export default Root;
