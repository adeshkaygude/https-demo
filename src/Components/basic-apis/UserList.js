import { Card, Container, Grid } from "@mui/material";
import React, { useEffect, useState } from "react";

const UserList = () => {
  const [data, setData] = useState();
  const loadData = async () => {
    //use fetch
    const response = await fetch("https://dummyjson.com/users");
    const result = await response.json();
    setData(result.users);
  };
  useEffect(() => {
    loadData();
  }, []);

  return (
    <Container>
      <h3>User List</h3>
      <Grid container spacing={2}>
        {Array?.isArray(data) &&
          data?.map((user) => (
            <Grid size={{ xs: 12, md: 4, lg: 3 }} key={user.id}>
              <Card sx={{ p: 2 }}>
                <img
                  src={user.image}
                  alt={user.firstName}
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "contain",
                  }}
                />
                <h4>
                  {" "}
                  Name :
                  {`${user?.firstName} ${user?.maidenName} ${user?.lastName}`}
                </h4>
                <p>age{user.age}</p>
                <p>phone{user.phone}</p>
                <p>gender{user.gender}</p>
                <p>email{user.email}</p>
              </Card>
            </Grid>
          ))}
      </Grid>
    </Container>
  );
};

export default UserList;
