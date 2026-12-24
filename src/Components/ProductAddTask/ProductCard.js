import React from "react";

import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
} from "@mui/material";

import { useNavigate } from "react-router";
import { useProduct } from "./ProductContext";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  const { state, dispatch } = useProduct();

  const isAdded = state.cart.some((item) => item.id === product.id);

  const addProduct = (e) => {
    e.stopPropagation();

    dispatch({
      type: "ADD_TO_CART",
      payload: product,
    });
  };

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        cursor: "pointer",
        transition: "0.3s",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: 5,
        },
      }}
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <CardMedia
        component="img"
        image={product.thumbnail}
        alt={product.title}
        sx={{
          height: 190,
          objectFit: "contain",
          p: 2,
        }}
      />

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography
          variant="h6"
          sx={{
            minHeight: 55,
            fontSize: "17px",
          }}
        >
          {product.title}
        </Typography>

        <Typography color="text.secondary" variant="body2">
          {product.category}
        </Typography>

        <Typography variant="h6" color="primary" sx={{ mt: 1 }}>
          ₹{product.price.toFixed(2)}
        </Typography>

        <Typography variant="body2">⭐ {product.rating}</Typography>

        <Button
          fullWidth
          variant="contained"
          disabled={isAdded}
          onClick={addProduct}
          sx={{ mt: 2 }}
        >
          {isAdded ? "Added to Cart" : "Add Product"}
        </Button>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
