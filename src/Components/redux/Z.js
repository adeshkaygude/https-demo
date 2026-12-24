import React from "react";
import { useSelector } from "react-redux";
import { selectCount } from "./CounterSlice";

const Z = () => {
  const count = useSelector(selectCount);

  return (
    <>
      <h3>Z Component, Count: {count}</h3>
    </>
  );
};

export default Z;
