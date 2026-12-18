import React from "react";
import UserAdd from "./UserAdd";
import { Routes, Route, NavLink } from "react-router";
import UserListDetails from "./UserListDetails";
import UserEdit from "./UserEdit";

const ApiCallMain = () => {
  return (
    <div>
      <div>
        <ul
          style={{
            display: "flex ",
            flexDirection: "row",
            justifyContent: "end",
            alignItems: "end",
            gap: "50px",
            margin: "10px",
          }}
        >
          <li>
            <NavLink to="/">List</NavLink>
          </li>
          <li>
            <NavLink to="/add">Add User</NavLink>
          </li>
        </ul>
      </div>

      <div>
        <Routes>
          <Route path="/" element={<UserListDetails />} />
          <Route path="/add" element={<UserAdd />} />
          <Route path="/edit/:id" element={<UserEdit />} />
        </Routes>
      </div>
    </div>
  );
};

export default ApiCallMain;
