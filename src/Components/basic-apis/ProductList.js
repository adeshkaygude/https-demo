import React, { useEffect, useState } from "react";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import Rating from "@mui/material/Rating";
import axios from "axios";

const ProductList = () => {
  const [data, setData] = useState([]);

  const loadData = async () => {
    //use axios
    // const response = await fetch("https://dummyjson.com/products");
    const { data } = await axios.get("https://dummyjson.com/products");
    // const result = await response.json();
    setData(data.products);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <Container>
      <h3>Products List</h3>

      <Grid container spacing={2}>
        {Array?.isArray(data) &&
          data?.map((prod) => (
            <Grid size={{ xs: 12, md: 4, lg: 3 }} key={prod.id}>
              <Card sx={{ p: 2 }}>
                <img
                  src={prod.thumbnail}
                  alt={prod.title}
                  style={{ width: "100%", height: 200, objectFit: "contain" }}
                />

                <h4>{prod.title}</h4>

                <p>
                  <b>Brand:</b> {prod.brand}
                </p>
                <p>
                  <b>Category:</b> {prod.category}
                </p>
                <p>
                  <b>Price:</b> {prod.price}
                </p>

                <Rating value={prod.rating} readOnly />
              </Card>
            </Grid>
          ))}
      </Grid>
    </Container>
  );
};

export default ProductList;
