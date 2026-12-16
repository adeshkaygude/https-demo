import React from "react";
import UserAdd from "./UserAdd";
import { Routes, Route, NavLink } from "react-router";
import UserListDetails from "./UserListDetails";

const ApiCallMain = () => {
  return (
    <div>
      <div>
        <ul>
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
        </Routes>
      </div>
    </div>
  );
};

export default ApiCallMain;
