import React from "react";
import { Container, Grid, Paper, TextField, Button } from "@mui/material";
import axios from "axios";
import { useForm } from "react-hook-form";

const AddUser = ({ reloadUser }) => {
  const { register, handleSubmit, reset } = useForm();

  const createUser = async (user) => {
    try {
      await axios.post("http://localhost:8080/users", user);

      reset({
        name: "",
        mobile: "",
        password: "",
        city: "",
        avatar: "",
      });

      reloadUser();

      alert("User created successfully");
    } catch (error) {
      console.error(error);
      alert("Could not create user");
    }
  };

  return (
    <Container>
      <Paper sx={{ p: 3 }}>
        <h3>Add User</h3>

        <form onSubmit={handleSubmit(createUser)}>
          <Grid container spacing={2}>
            <Grid size={12}>
              <TextField
                fullWidth
                label="Name"
                {...register("name", { required: true })}
              />
            </Grid>

            <Grid size={12}>
              <TextField
                fullWidth
                label="Mobile"
                {...register("mobile", { required: true })}
              />
            </Grid>

            <Grid size={12}>
              <TextField
                fullWidth
                label="City"
                {...register("city", { required: true })}
              />
            </Grid>

            <Grid size={12}>
              <TextField
                fullWidth
                type="password"
                label="Password"
                {...register("password", { required: true })}
              />
            </Grid>

            <Grid size={12}>
              <TextField fullWidth label="Avatar URL" {...register("avatar")} />
            </Grid>

            <Grid size={12}>
              <Button type="submit" variant="contained" fullWidth>
                Create User
              </Button>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Container>
  );
};

export default AddUser;
