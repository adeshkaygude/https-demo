import React, { createContext, useContext, useEffect, useReducer } from "react";

import axios from "axios";

import ProductReducer, { initialState } from "./ProductReducer";

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [state, dispatch] = useReducer(ProductReducer, initialState);

  useEffect(() => {
    const getProducts = async () => {
      dispatch({ type: "FETCH_START" });

      try {
        const response = await axios.get(
          "https://dummyjson.com/products?limit=0",
        );

        dispatch({
          type: "FETCH_SUCCESS",
          payload: response.data.products,
        });
      } catch (error) {
        dispatch({
          type: "FETCH_ERROR",
          payload: error.message,
        });
      }
    };

    getProducts();
  }, []);

  return (
    <ProductContext.Provider value={{ state, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProduct = () => {
  return useContext(ProductContext);
};
