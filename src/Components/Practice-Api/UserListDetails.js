import React, { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router";

const UserListDetails = () => {
  const [userData, setUserData] = useState([]);
  const Navigate = useNavigate();
  const url = "http://localhost:8080/users";

  // Call API when component loads
  useEffect(() => {
    const getUserData = async () => {
      try {
        let response = await fetch(url);
        response = await response.json();

        console.log(response);
        setUserData(response);
      } catch (error) {
        console.log("Error fetching user data:", error);
      }
    };

    getUserData();
  }, []);

  // Delete User
  const deleteUser = async (id) => {
    console.log(id);

    try {
      let response = await fetch(url + "/" + id, {
        method: "DELETE",
      });

      if (response.ok) {
        alert("Record deleted successfully");

        // Update state after deletion
        setUserData((prevData) => prevData.filter((el) => el.id !== id));
      } else {
        alert("Failed to delete record");
      }
    } catch (error) {
      console.log("Delete Error:", error);
    }
  };

  const editUser = (id) => {
    Navigate("/edit/" + id);
  };

  return (
    <div>
      <h3>User List</h3>

      {userData.map((el) => (
        <ul key={el.id}>
          <li>Name: {el.name}</li>
          <li>Age: {el.age}</li>
          <li>Email: {el.email}</li>

          <button onClick={() => deleteUser(el.id)}>Delete User</button>
          <button onClick={() => editUser(el.id)}>edit User</button>
        </ul>
      ))}
    </div>
  );
};

export default UserListDetails;
