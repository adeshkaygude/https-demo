import React, { useEffect, useState } from "react";

import {
  Container,
  Grid,
  Card,
  CardContent,
//   Button,
  IconButton,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import axios from "axios";
import Swal from "sweetalert2";

import EditUser from "./EditUser";

const UserList = ({ refresh }) => {
  const [users, setUsers] = useState([]);

  const [selectedUser, setSelectedUser] = useState({});

  const [open, setOpen] = useState(false);

  // GET API

  const loadData = async () => {
    try {
      const { data } = await axios.get("http://localhost:8080/users");

      setUsers(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadData();
  }, [refresh]);

  // DELETE API

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",

      text: "You want to delete this user?",

      icon: "warning",

      showCancelButton: true,

      confirmButtonText: "Yes, Delete",

      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`http://localhost:8080/users/${id}`);

        Swal.fire({
          title: "User Deleted!",

          text: "User has been deleted successfully",

          icon: "success",
        });

        loadData();
      } catch (error) {
        console.error(error);

        Swal.fire("Error!", "User could not be deleted", "error");
      }
    }
  };

  // EDIT USER

  const handleEdit = (user) => {
    setSelectedUser(user);

    setOpen(true);
  };

  return (
    <Container>
      <h3>User List</h3>

      <EditUser
        selectedUser={selectedUser}
        open={open}
        onClose={() => setOpen(false)}
        loadData={loadData}
      />

      <Grid container spacing={2}>
        {users.map((user) => (
          <Grid key={user.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
            <Card sx={{ p: 2 }}>
              <img
                src={user.avatar || "https://via.placeholder.com/200"}
                alt={user.name}
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                }}
              />

              <CardContent>
                <h3>{user.name}</h3>

                <p>
                  <b>Mobile:</b> {user.mobile}
                </p>

                <p>
                  <b>City:</b> {user.city}
                </p>

                <IconButton color="primary" onClick={() => handleEdit(user)}>
                  <EditIcon />
                </IconButton>

                <IconButton color="error" onClick={() => handleDelete(user.id)}>
                  <DeleteIcon />
                </IconButton>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default UserList;
