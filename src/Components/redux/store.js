import { configureStore } from "@reduxjs/toolkit";
import CountReducer from "./CounterSlice";

const store = configureStore({
  reducer: {
    counter: CountReducer,
  },
});

export default store;
