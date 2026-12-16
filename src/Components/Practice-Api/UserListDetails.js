import React, { useEffect, useState } from "react";

const UserListDetails = () => {
  const [userData, setUserData] = useState([]);
  // api call logic
  const getUserData = async () => {
    const url = "http://localhost:8080/users";
    let response = await fetch(url);
    response = await response.json();
    console.log(response);
    setUserData(response);
  };
  useEffect(() => {
    getUserData();
  }, []);
  return (
    <div>
      <h3>User List </h3>
      {userData.map((el) => (
        <ul key={el.id}>
          <li>name : {el.name}</li>
          <li>age : {el.age}</li>
          <li>email : {el.email}</li>
        </ul>
      ))}
    </div>
  );
};

export default UserListDetails;
