import React, { useEffect } from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  Grid,
  Paper,
  TextField,
  Button,
} from "@mui/material";

import axios from "axios";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";

const EditUser = ({ selectedUser, open, onClose, loadData }) => {
  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    reset({
      name: selectedUser?.name || "",
      mobile: selectedUser?.mobile || "",
      city: selectedUser?.city || "",
      password: selectedUser?.password || "",
      avatar: selectedUser?.avatar || "",
    });
  }, [selectedUser, reset]);

  const editUser = async (user) => {
    try {
      await axios.put(`http://localhost:8080/users/${selectedUser.id}`, user);

      Swal.fire(
        "User Updated!",
        "User has been updated successfully",
        "success",
      );

      loadData();

      onClose();
    } catch (error) {
      console.error(error);

      Swal.fire("Error!", "User could not be updated", "error");
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit User</DialogTitle>

      <DialogContent>
        <Paper sx={{ p: 2 }}>
          <form onSubmit={handleSubmit(editUser)}>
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
                <TextField
                  fullWidth
                  label="Avatar URL"
                  {...register("avatar")}
                />
              </Grid>

              <Grid size={12}>
                <Button type="submit" variant="contained" fullWidth>
                  Update User
                </Button>
              </Grid>
            </Grid>
          </form>
        </Paper>
      </DialogContent>
    </Dialog>
  );
};

export default EditUser;
