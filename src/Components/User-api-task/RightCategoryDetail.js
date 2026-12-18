import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router";

import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Paper,
  Rating,
  Box,
} from "@mui/material";

const RightCategoryDetail = () => {
  const [product, setProduct] = useState([]);

  const { category } = useParams();

  // API Call
  const getCategory = async () => {
    try {
      const response = await fetch("https://fakestoreapi.com/products");

      const data = await response.json();

      setProduct(data);
    } catch (error) {
      console.log("API Error:", error);
    }
  };

  useEffect(() => {
    getCategory();
  }, []);

  // Filter Products
  const products = useMemo(() => {
    if (!category) {
      return product;
    }

    return product.filter((p) => p.category === category);
  }, [product, category]);

  return (
    <Grid container spacing={2}>
      {products.map((p) => (
        <Grid key={p.id} size={{ xs: 12, sm: 6, md: 4 }}>
          <Card
            sx={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              borderRadius: 2,
              boxShadow: 3,
            }}
          >
            {/* Product Image */}
            <CardMedia
              component="img"
              image={p.image}
              alt={p.title}
              sx={{
                height: 200,
                objectFit: "contain",
                p: 2,
              }}
            />

            <Link
              to={`/product/${p.id}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <CardContent
                sx={{ flexGrow: 1 }}
                style={{ textDecoration: "none" }}
              >
                {/* Product ID */}
                <Typography
                  variant="caption"
                  color="text.secondary"
                  style={{ textDecoration: "none" }}
                >
                  Product ID: {p.id}
                </Typography>

                {/* Product Title */}
                <Typography
                  variant="h6"
                  fontWeight="bold"
                  sx={{ mt: 1 }}
                  style={{ textDecoration: "none" }}
                >
                  {p.title}
                </Typography>

                {/* Price */}
                <Typography
                  variant="h6"
                  color="primary"
                  sx={{ mt: 1 }}
                  style={{ textDecoration: "none" }}
                >
                  Price: ${p.price}
                </Typography>

                {/* Category */}
                <Typography
                  variant="body2"
                  sx={{ mt: 1 }}
                  style={{ textDecoration: "none" }}
                >
                  Category: {p.category}
                </Typography>

                {/* Description */}
                <Typography
                  style={{ textDecoration: "none" }}
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 1, lineHeight: 1.6 }}
                >
                  {p.description}
                </Typography>

                {/* Rating */}
                <Box sx={{ mt: 2 }}>
                  <Typography variant="body2">Rating:</Typography>

                  <Rating
                    value={p.rating?.rate || 0}
                    precision={0.1}
                    readOnly
                  />

                  <Typography variant="caption" color="text.secondary">
                    {p.rating?.rate} / 5 ({p.rating?.count} reviews)
                  </Typography>
                </Box>
              </CardContent>
            </Link>
          </Card>
        </Grid>
      ))}

      {/* No Products */}
      {products.length === 0 && (
        <Grid size={12}>
          <Paper sx={{ p: 3, textAlign: "center" }}>
            <Typography variant="h6">No Products Found</Typography>
          </Paper>
        </Grid>
      )}
    </Grid>
  );
};

export default RightCategoryDetail;
