import React, { useReducer } from "react";
const intialState = {
  count: 0,
};
const reducer = (state, action) => {
  switch (action.type) {
    case "INCREMENT":
      return {
        count: state.count + 1,
      };
    case "DECREMENT":
      return {
        count: state.count - 1,
      };
    case "RESET":
      return {
        count: (state.count = 0),
      };
    default:
      return state;
  }
};
const CounterUseReducer = () => {
  const [state, dispatch] = useReducer(reducer, intialState);
  return (
    <div>
      <h3>count is : {state.count}</h3>
      <button
        onClick={() => {
          dispatch({ type: "INCREMENT" });
        }}
      >
        increase count
      </button>
      <button onClick={() => dispatch({ type: "DECREMENT" })}>
        decrease count
      </button>
      <button onClick={() => dispatch({ type: "RESET" })}>reset</button>
    </div>
  );
};

export default CounterUseReducer;
