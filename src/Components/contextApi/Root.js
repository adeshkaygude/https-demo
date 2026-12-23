import { CounterContext } from "./CounterContext";
import A from "./A";
import C from "./C";
import B from "./B";
import { useReducer } from "react";
const initialState = {
  count: 0,
};
const reducer = (state, action) => {
  switch (action.type) {
    case "INCREMENT":
      return {
        count: state.count + action.value,
      };
    case "DECREMENT":
      return {
        count: state.count - action.value,
      };
    case "RESET":
      return {
        count: (state.count = action.value),
      };
    default:
      return state;
  }
};
const Root = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <div>
      <h3>Root element </h3>
      <CounterContext.Provider value={{ state, dispatch }}>
        <A />
        <B />
        <C />
      </CounterContext.Provider>
    </div>
  );
};

export default Root;
