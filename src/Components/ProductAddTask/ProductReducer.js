export const initialState = {
  products: [],
  cart: [],
  quantities: {},
  loading: false,
  error: null,
};

const ProductReducer = (state, action) => {
  switch (action.type) {
    case "FETCH_START":
      return {
        ...state,
        loading: true,
        error: null,
      };

    case "FETCH_SUCCESS":
      return {
        ...state,
        loading: false,
        products: action.payload,
      };

    case "FETCH_ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case "INCREMENT":
      return {
        ...state,
        quantities: {
          ...state.quantities,
          [action.payload]: (state.quantities[action.payload] || 1) + 1,
        },
      };

    case "DECREMENT":
      return {
        ...state,
        quantities: {
          ...state.quantities,
          [action.payload]: Math.max(
            1,
            (state.quantities[action.payload] || 1) - 1,
          ),
        },
      };

    case "ADD_TO_CART": {
      const exists = state.cart.some((item) => item.id === action.payload.id);

      if (exists) return state;

      return {
        ...state,
        cart: [
          ...state.cart,
          {
            ...action.payload,
            quantity: state.quantities[action.payload.id] || 1,
          },
        ],
      };
    }

    case "CART_INCREMENT":
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      };

    case "CART_DECREMENT":
      return {
        ...state,
        cart: state.cart
          .map((item) =>
            item.id === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item,
          )
          .filter((item) => item.quantity > 0),
      };

    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.payload),
      };

    default:
      return state;
  }
};

export default ProductReducer;
