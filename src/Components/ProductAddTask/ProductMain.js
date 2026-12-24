import React from "react";

import { Routes, Route, Navigate } from "react-router";

import {
  Container,
  Typography,
  Box,
  Paper,
  Button,
  Stack,
} from "@mui/material";

import Header from "./Header";
import CardPage from "./CardPage";
import ProductList from "./ProductList";
import ProductDetails from "./ProductDetails";

import { ProductProvider, useProduct } from "./ProductContext";

import "./App.css";

// CART PAGE
const CartPage = () => {
  const { state, dispatch } = useProduct();

  const total = state.cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Shopping Cart
      </Typography>

      {state.cart.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: "center" }}>
          <Typography variant="h6">Your Cart is Empty!</Typography>

          <Button href="/card" variant="contained" sx={{ mt: 2 }}>
            Shop Now
          </Button>
        </Paper>
      ) : (
        <>
          {state.cart.map((item) => (
            <Paper
              key={item.id}
              sx={{
                p: 2,
                mb: 2,
                display: "flex",
                gap: 2,
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >
              <Box
                component="img"
                src={item.thumbnail}
                alt={item.title}
                sx={{
                  width: 100,
                  height: 100,
                  objectFit: "contain",
                }}
              />

              <Box sx={{ flex: 1, minWidth: 150 }}>
                <Typography variant="h6">{item.title}</Typography>

                <Typography color="primary">
                  ₹{item.price.toFixed(2)}
                </Typography>

                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1}
                  sx={{ mt: 2, flexWrap: "wrap" }}
                >
                  <Button
                    variant="outlined"
                    onClick={() =>
                      dispatch({
                        type: "CART_DECREMENT",
                        payload: item.id,
                      })
                    }
                  >
                    -
                  </Button>

                  <Typography>{item.quantity}</Typography>

                  <Button
                    variant="outlined"
                    onClick={() =>
                      dispatch({
                        type: "CART_INCREMENT",
                        payload: item.id,
                      })
                    }
                  >
                    +
                  </Button>

                  <Button
                    color="error"
                    onClick={() =>
                      dispatch({
                        type: "REMOVE_FROM_CART",
                        payload: item.id,
                      })
                    }
                  >
                    Remove
                  </Button>
                </Stack>
              </Box>

              <Typography fontWeight="bold">
                ₹{(item.price * item.quantity).toFixed(2)}
              </Typography>
            </Paper>
          ))}

          <Paper sx={{ p: 3, textAlign: "right" }}>
            <Typography variant="h5" fontWeight="bold">
              Total: ₹{total.toFixed(2)}
            </Typography>
          </Paper>
        </>
      )}
    </Container>
  );
};

// MAIN COMPONENT
const ProductMain = () => {
  return (
    <ProductProvider>
      <Header />

      <Routes>
        <Route path="/" element={<Navigate to="/card" replace />} />

        <Route path="/card" element={<CardPage />} />

        <Route path="/products" element={<ProductList />} />

        <Route path="/product/:id" element={<ProductDetails />} />

        <Route path="/cart" element={<CartPage />} />

        <Route path="*" element={<Navigate to="/card" replace />} />
      </Routes>
    </ProductProvider>
  );
};

export default ProductMain;
