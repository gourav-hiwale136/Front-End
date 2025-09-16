import React, {useEffect, useState} from 'react'
import axios from "axios";
const Signup = () => {
  

  const [userdata, setuserdata] = useState({
    name:"",
    email:"",
    password:"",
  });

  const handleChange = (e) => {
    setuserdata({...userdata,[e.target.name] : e.target.value})
  }

const showMe = async() => {
  await axios.post("http://localhost:3000/Users", { ...userdata, role: "user" });

}

  return (
    
      <form onSubmit={showMe} id="signupform">
        <label>Username</label>
        <br />
        <input type="text" onChange={handleChange} name="name" />
        <br />
        <br />
        <label id='label2'>G-mail</label>
        <br />
        <input type="email" onChange={handleChange} name="email" />
        <br />
        <br />
        <label>Password</label>
        <br />
        <input type="password" onChange={handleChange} name="password" />
        <br />
        <br />
        <input className="submit" type="submit" value={"Signup"} />
      </form>
    
  );
}

export default Signup
