import React from "react";

import {
  Container,
  Typography,
  Box,
  Paper,
  Button,
  Stack,
  CircularProgress,
} from "@mui/material";

import { useParams, useNavigate } from "react-router";
import { useProduct } from "./ProductContext";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { state, dispatch } = useProduct();

  const product = state.products.find((item) => item.id === Number(id));

  if (state.loading) {
    return <CircularProgress sx={{ m: 5 }} />;
  }

  if (!product) {
    return (
      <Container sx={{ py: 5 }}>
        <Typography variant="h5">Product not found!</Typography>
        <Button onClick={() => navigate("/card")}>Back to Products</Button>
      </Container>
    );
  }

  const quantity = state.quantities[product.id] || 1;

  const isAdded = state.cart.some((item) => item.id === product.id);

  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      <Paper elevation={3} sx={{ p: { xs: 2, md: 4 } }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: 4,
            alignItems: "center",
          }}
        >
          <Box
            component="img"
            src={product.thumbnail}
            alt={product.title}
            sx={{
              width: { xs: "100%", md: "45%" },
              height: 300,
              objectFit: "contain",
            }}
          />

          <Box sx={{ flex: 1, width: "100%" }}>
            <Typography variant="h4" fontWeight="bold">
              {product.title}
            </Typography>

            <Typography color="text.secondary" sx={{ my: 2 }}>
              {product.description}
            </Typography>

            <Typography variant="h5" color="primary">
              ₹{product.price.toFixed(2)}
            </Typography>

            <Typography sx={{ mt: 1 }}>⭐ Rating: {product.rating}</Typography>

            <Typography sx={{ mt: 3, mb: 1 }}>Select Quantity</Typography>

            <Stack direction="row" spacing={2} alignItems="center">
              <Button
                variant="outlined"
                disabled={quantity <= 1 || isAdded}
                onClick={() =>
                  dispatch({
                    type: "DECREMENT",
                    payload: product.id,
                  })
                }
              >
                -
              </Button>

              <Typography variant="h6">{quantity}</Typography>

              <Button
                variant="outlined"
                disabled={isAdded}
                onClick={() =>
                  dispatch({
                    type: "INCREMENT",
                    payload: product.id,
                  })
                }
              >
                +
              </Button>
            </Stack>

            <Button
              fullWidth
              variant="contained"
              sx={{ mt: 3 }}
              disabled={isAdded}
              onClick={() =>
                dispatch({
                  type: "ADD_TO_CART",
                  payload: product,
                })
              }
            >
              {isAdded ? "Added to Cart" : "Add Product"}
            </Button>

            <Button fullWidth sx={{ mt: 1 }} onClick={() => navigate("/cart")}>
              Go to Cart
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default ProductDetails;
