import React, { useContext } from "react";
import { CounterContext } from "./CounterContext";

const C = () => {
  const { state } = useContext(CounterContext);
  return (
    <div>
      <h3>count {state.count}</h3>
    </div>
  );
};

export default C;
