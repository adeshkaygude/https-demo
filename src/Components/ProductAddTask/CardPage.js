import React from "react";

import { Container, Typography } from "@mui/material";

import ProductPage from "./ProductPage";

const CardPage = () => {
  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="bold" sx={{ mb: 3 }}>
        All Products
      </Typography>

      <ProductPage />
    </Container>
  );
};

export default CardPage;
