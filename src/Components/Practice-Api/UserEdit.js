import React, { useEffect, useState } from "react";
import { useParams } from "react-router";

const UserEdit = () => {
  const { id } = useParams();
  const url = "http://localhost:8080/users/" + id;

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const getUserData = async () => {
      let response = await fetch(url);
      response = await response.json();

      setName(response.name);
      setAge(response.age);
      setEmail(response.email);
    };
    getUserData();
  }, [url]);

  const updateUserData = async () => {
    let response = await fetch(url, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, age, email }),
    });

    response = await response.json();

    if (response) {
      alert("User data updated");
    }
  };

  return (
    <div>
      <h3>Edit User</h3>

      <input
        type="text"
        placeholder="enter name"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <br />
      <br />

      <input
        type="text"
        placeholder="enter age"
        value={age}
        onChange={(event) => setAge(event.target.value)}
      />
      <br />
      <br />

      <input
        type="text"
        placeholder="enter email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <br />
      <br />

      <button onClick={updateUserData}>Update User</button>
    </div>
  );
};

export default UserEdit;
