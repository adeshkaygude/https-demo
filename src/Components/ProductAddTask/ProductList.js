import React from "react";

import {
  Container,
  Typography,
  Box,
  Paper,
  Button,
  CircularProgress,
} from "@mui/material";

import { useNavigate } from "react-router";
import { useProduct } from "./ProductContext";

const ProductList = () => {
  const { state } = useProduct();
  const navigate = useNavigate();

  if (state.loading) {
    return <CircularProgress sx={{ m: 5 }} />;
  }

  if (state.error) {
    return <Typography color="error">{state.error}</Typography>;
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Product List
      </Typography>

      {state.products.map((product) => (
        <Paper
          key={product.id}
          elevation={2}
          sx={{
            p: 2,
            mb: 2,
            display: "flex",
            alignItems: "center",
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          <Box
            component="img"
            src={product.thumbnail}
            alt={product.title}
            sx={{
              width: 90,
              height: 90,
              objectFit: "contain",
            }}
          />

          <Box sx={{ flex: 1, minWidth: 150 }}>
            <Typography variant="h6">{product.title}</Typography>

            <Typography color="text.secondary">{product.category}</Typography>

            <Typography color="primary" fontWeight="bold">
              ₹{product.price.toFixed(2)}
            </Typography>
          </Box>

          <Button
            variant="outlined"
            onClick={() => navigate(`/product/${product.id}`)}
          >
            View Product
          </Button>
        </Paper>
      ))}
    </Container>
  );
};

export default ProductList;
