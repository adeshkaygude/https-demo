import React, { useEffect, useState } from "react";
import { NavLink } from "react-router";

import {
  Paper,
  Typography,
  List,
  ListItemButton,
  ListItemText,
} from "@mui/material";

const LeftCategory = () => {
  const [category, setCategory] = useState([]);

  // Call API
  const getCategory = async () => {
    const response = await fetch(
      "https://fakestoreapi.com/products/categories",
    );

    const data = await response.json();

    setCategory(data);
  };

  useEffect(() => {
    getCategory();
  }, []);

  return (
    <Paper elevation={3} sx={{ p: 2 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Select Category
      </Typography>

      <List>
        <ListItemButton
          component={NavLink}
          to="/"
          sx={{
            "&.active": {
              backgroundColor: "#bbdefb",
            },
          }}
        >
          <ListItemText primary="All Products" />
        </ListItemButton>

        {category.map((c, index) => (
          <ListItemButton
            key={index}
            component={NavLink}
            to={`/${encodeURIComponent(c)}`}
            sx={{
              "&.active": {
                backgroundColor: "#bbdefb",
              },
            }}
          >
            <ListItemText primary={c} />
          </ListItemButton>
        ))}
      </List>
    </Paper>
  );
};

export default LeftCategory;
