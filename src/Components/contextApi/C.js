import React, { useContext } from "react";
import { CounterContext } from "./CounterContext";

const C = () => {
  const { count } = useContext(CounterContext);
  return (
    <div>
      <h3>count {count}</h3>
    </div>
  );
};

export default C;
