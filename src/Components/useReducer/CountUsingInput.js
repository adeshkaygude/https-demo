import React, { useReducer } from "react";

const initialState = {
  count: 0,
};
const reducer = (state, action) => {
  switch (action.type) {
    case "SetCount":
      return {
        count: (state.count = action.value),
      };
    default:
      return state;
  }
};

const CountUsingInput = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <div>
      <h2> count is : {state.count}</h2>
      <input
        type="text"
        placeholder="enter count"
        value={state.count}
        onChange={(event) =>
          dispatch({ type: "SetCount", value: event.target.value })
        }
      />
    </div>
  );
};

export default CountUsingInput;
