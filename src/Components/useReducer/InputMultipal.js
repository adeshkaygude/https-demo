import React, { useReducer } from "react";

const initialState = {
  name: "",
  age: "",
  salary: "",
};

const reducer = (state, action) => {
  if (action.type === "name") {
    return {
      ...state,
      [action.type]: action.value,
    };
  } else if (action.type === "age") {
    return {
      ...state,
      [action.type]: action.value,
    };
  } else if (action.type === "salary") {
    return {
      ...state,
      [action.type]: action.value,
    };
  }
};
const InputMultipal = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <div>
      <h2>name : {state.name}</h2>
      <h2>age : {state.age}</h2>
      <h2>salary : {state.salary}</h2>

      <input
        type="text"
        placeholder="enter your name : "
        onChange={(event) =>
          dispatch({ type: "name", value: event.target.value })
        }
      />
      <input
        type="number"
        placeholder="enter your age :"
        onChange={(event) =>
          dispatch({ type: "age", value: event.target.value })
        }
      />
      <input
        type="name"
        placeholder="enter your salary "
        onChange={(event) =>
          dispatch({ type: "salary", value: event.target.value })
        }
      />
    </div>
  );
};

export default InputMultipal;
