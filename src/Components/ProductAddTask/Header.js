import React from "react";

import { AppBar, Toolbar, Typography, Button, Badge, Box } from "@mui/material";

import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

import { Link, useLocation } from "react-router";
import { useProduct } from "./ProductContext";

const Header = () => {
  const { state } = useProduct();
  const location = useLocation();

  const cartCount = state.cart.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const navStyle = (path) => ({
    color: "white",
    borderBottom:
      location.pathname === path ? "2px solid white" : "2px solid transparent",
    borderRadius: 0,
  });

  return (
    <AppBar position="sticky">
      <Toolbar sx={{ flexWrap: "wrap", gap: 1 }}>
        <Typography
          variant="h5"
          component={Link}
          to="/card"
          sx={{
            flexGrow: 1,
            color: "white",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          MyShop
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Button component={Link} to="/card" sx={navStyle("/card")}>
            Card
          </Button>

          <Button component={Link} to="/products" sx={navStyle("/products")}>
            Product List
          </Button>

          <Button component={Link} to="/cart" sx={{ color: "white" }}>
            <Badge badgeContent={cartCount} color="error">
              <ShoppingCartIcon />
            </Badge>
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
