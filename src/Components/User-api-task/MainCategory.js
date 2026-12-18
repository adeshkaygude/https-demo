import React from "react";
import { Routes, Route } from "react-router";

import { Container, Grid, Box } from "@mui/material";

import LeftCategory from "./LeftCategory";
import RightCategoryDetail from "./RightCategoryDetail";
import ProductDetail from "./ProductDetail";

const MainCategory = () => {
  return (
    <Container maxWidth="xl" sx={{ mt: 3 }}>
      <Grid container spacing={2}>
        {/* Left Side */}
        <Grid size={{ xs: 12, md: 3 }}>
          <LeftCategory />
        </Grid>

        {/* Right Side */}
        <Grid size={{ xs: 12, md: 9 }}>
          <Box>
            <Routes>
              <Route path="/" element={<RightCategoryDetail />} />

              <Route path="/:category" element={<RightCategoryDetail />} />
              <Route path="/product/:product" element={<ProductDetail />} />
            </Routes>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
};

export default MainCategory;
