import React, { useEffect, useState } from "react";
import { useParams } from "react-router";

import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  CircularProgress,
} from "@mui/material";

const RightCategerDetail = () => {
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);

  const { category } = useParams();

  // Call API
  const getProduct = async () => {
    try {
      const url = "https://fakestoreapi.com/products";

      let response = await fetch(url);
      response = await response.json();

      setProduct(response);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProduct();
  }, []);

  // Filter products
  const filterProduct = category
    ? product.filter((p) => p.category === category)
    : product;

  if (loading) {
    return <CircularProgress />;
  }

  return (
    <Grid container spacing={2}>
      {filterProduct.map((p) => (
        <Grid key={p.id} size={{ xs: 12, sm: 6, md: 4 }}>
          <Card sx={{ height: "100%" }}>
            <CardMedia
              component="img"
              image={p.image}
              alt={p.title}
              sx={{
                height: 180,
                objectFit: "contain",
                p: 2,
              }}
            />

            <CardContent>
              <Typography variant="h6">{p.title}</Typography>

              <Typography color="primary" sx={{ mt: 1 }}>
                Price: ${p.price}
              </Typography>

              <Typography variant="body2" sx={{ mt: 1 }}>
                {p.category}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}

      {filterProduct.length === 0 && (
        <Typography sx={{ p: 2 }}>No products found.</Typography>
      )}
    </Grid>
  );
};

export default RightCategerDetail;
