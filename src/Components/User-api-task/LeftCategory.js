import React, { useEffect, useState } from "react";
import { NavLink } from "react-router";

import {
  Paper,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";

const LeftCategory = () => {
  const [product, setProduct] = useState([]);

  // Call API
  const getCategory = async () => {
    const url = "https://fakestoreapi.com/products";

    let response = await fetch(url);
    response = await response.json();

    setProduct(response);
  };

  useEffect(() => {
    getCategory();
  }, []);

  // Get unique categories
  const categories = [...new Set(product.map((p) => p.category))];

  return (
    <Paper elevation={3} sx={{ p: 2 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Select Category
      </Typography>

      <List>
        <ListItem disablePadding>
          <ListItemButton component={NavLink} to="/">
            <ListItemText primary="All Products" />
          </ListItemButton>
        </ListItem>

        {categories.map((category) => (
          <ListItem key={category} disablePadding>
            <ListItemButton
              component={NavLink}
              to={`/${encodeURIComponent(category)}`}
            >
              <ListItemText primary={category} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default LeftCategory;
