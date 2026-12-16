import React, { useState } from "react";
import AddUser from "./AddUser";
import UserList from "./UserList";

const UserApp = () => {
  const [refresh, setRefresh] = useState(0);

  const reloadUser = () => {
    setRefresh((prev) => prev + 1);
  };

  return (
    <div>
      <h2>User Management App</h2>

      <hr />

      <AddUser reloadUser={reloadUser} />

      <hr />

      <UserList refresh={refresh} />
    </div>
  );
};

export default UserApp;
 