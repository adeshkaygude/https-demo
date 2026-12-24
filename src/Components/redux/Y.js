import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, reset, selectCount } from "./CounterSlice";

const Y = () => {
  const count = useSelector(selectCount);
  const dispatch = useDispatch();
  return (
    <>
      <h3>X Component , Count : {count}</h3>
      <button onClick={() => dispatch(increment(5))}>++</button>
      <button onClick={() => dispatch(decrement(5))}>--</button>
      <button onClick={() => dispatch(reset())}>X</button>
    </>
  );
};

export default Y;
