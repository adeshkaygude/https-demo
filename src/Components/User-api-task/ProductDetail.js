import React, { useEffect, useState } from "react";
import { useParams } from "react-router";

import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Rating,
} from "@mui/material";

const ProductDetail = () => {
  const [product, setProduct] = useState(null);

  // Get Product ID from URL
  const { product: productId } = useParams();

  useEffect(() => {
    // API Call
    const getProduct = async () => {
      try {
        const response = await fetch(
          `https://fakestoreapi.com/products/${productId}`,
        );

        const data = await response.json();

        setProduct(data);
      } catch (error) {
        console.log("API Error:", error);
      }
    };
    getProduct();
  }, [productId]);

  if (!product) {
    return <h3>Loading Product...</h3>;
  }

  return (
    <Grid container spacing={2}>
      <Card>
        <CardMedia
          component="img"
          image={product.image}
          alt={product.title}
          sx={{
            height: 350,
            objectFit: "contain",
            p: 2,
          }}
        />

        <Card sx={{ height: "100%" }}>
          <CardContent>
            <Typography variant="caption">Product ID: {product.id}</Typography>

            <Typography variant="h5" fontWeight="bold" sx={{ mt: 2 }}>
              {product.title}
            </Typography>

            <Typography variant="h5" color="primary" sx={{ mt: 2 }}>
              Price: ${product.price}
            </Typography>

            <Typography sx={{ mt: 2 }}>Category: {product.category}</Typography>

            <Typography sx={{ mt: 2 }}>{product.description}</Typography>

            <Box sx={{ mt: 2 }}>
              <Typography>Rating:</Typography>

              <Rating
                value={product.rating?.rate || 0}
                precision={0.1}
                readOnly
              />

              <Typography variant="caption">
                {product.rating?.rate} / 5 ({product.rating?.count} reviews)
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Card>
    </Grid>
  );
};

export default ProductDetail;
