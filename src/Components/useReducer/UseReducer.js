import React, { useReducer, useRef } from "react";

// सुरुवातीला सर्व input fields रिकामे ठेवले आहेत.
// हा object आपली initial state आहे.
const emptyData = {
  name: "",
  password: "",
  email: "",
  city: "",
  address: "",
};

// Reducer function दोन parameters स्वीकारते:
// data = सध्याची state
// action = dispatch मधून आलेली माहिती

const reducer = (data, action) => {
  // Spread operator वापरून जुनी state copy केली जाते.
  // action.type नुसार property update होते.
  // action.val ही नवीन value असते.

  return { ...data, [action.type]: action.val };
};

const UseReducer = () => {
  // useReducer दोन values return करते:
  // state = सध्याचा data
  // dispatch = state update करण्यासाठी function

  const [state, dispatch] = useReducer(reducer, emptyData);

  // प्रत्येक state update झाल्यावर console मध्ये data दिसेल.
  console.log(state);

  return (
    <div>
      <h1>Use Reducer</h1>

      {/* Name input */}
      <input
        type="text"
        placeholder="enter your name"
        onChange={(event) =>
          dispatch({ val: event.target.value, type: "name" })
        }
      />
      <br />

      {/* Password input */}
      <input
        type="text"
        placeholder="enter your password"
        onChange={(event) =>
          dispatch({ val: event.target.value, type: "password" })
        }
      />
      <br />

      {/* Email input */}
      <input
        type="text"
        placeholder="enter your email"
        onChange={(event) =>
          dispatch({ val: event.target.value, type: "email" })
        }
      />
      <br />

      {/* City input */}
      <input
        type="text"
        placeholder="enter your city"
        onChange={(event) =>
          dispatch({ val: event.target.value, type: "city" })
        }
      />
      <br />

      {/* Address input */}
      <input
        type="text"
        placeholder="enter your address"
        onChange={(event) =>
          dispatch({ val: event.target.value, type: "address" })
        }
      />
      <br />

      {/* State हा object आहे, त्यामुळे map() वापरता येत नाही.
          त्याऐवजी direct properties access करायच्या आहेत. */}

      <div>
        <ul>
          <li>Name: {state.name}</li>
          <li>Password: {state.password}</li>
          <li>Email: {state.email}</li>
          <li>City: {state.city}</li>
          <li>Address: {state.address}</li>
        </ul>
      </div>

      {/* Button click केल्यावर सध्याची state console मध्ये दिसेल. */}
      <button onClick={() => console.log(state)}>Add Details</button>
    </div>
  );
};

export default UseReducer;
