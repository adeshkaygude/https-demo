import React from "react";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";

import { BrowserRouter, Routes, Route } from "react-router";

import LeftCategory from "./LeftCategory";
import RightCategerDetail from "./RightCategerDetail";

const MainCategory = () => {
  return (
    <BrowserRouter>
      <Container maxWidth="xl">
        <Grid container spacing={2} sx={{ mt: 3 }}>
          <Grid size={{ xs: 12, md: 3 }}>
            <LeftCategory />
          </Grid>

          <Grid size={{ xs: 12, md: 9 }}>
            <Box>
              <Routes>
                <Route path="/" element={<RightCategerDetail />} />

                <Route path="/:category" element={<RightCategerDetail />} />
              </Routes>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </BrowserRouter>
  );
};

export default MainCategory;
