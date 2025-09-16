import React, {useEffect, useState} from 'react'
import axios from 'axios'

const Login = () => {

 const [existinguser, setexistinguser] = useState({
   email: "",
   password: ""
 });

const handleSubmit =(e)=> {
      setexistinguser[{...existinguser,[e.target.name] : e.target.value}]
}

const click = async()=> {
      await axios.get("http://localhost:3000/Users", {...existinguser, role: "existinguser"} );          
}


 
  return (
  
      <form onSubmit={handleSubmit} id="loginform">
        <br />
        <label id="email">G-mail</label>
        <br />
        <br />
        <input type="email" onChange={click} name="email" />
        <br />
        <br />
        <label>Password</label>
        <br />
        <br />
        <input type="password" onChange={click} name="password" />
        <br />
        <br />
        <input className="value" type="submit" value={"Login"} />
      </form>
    
  );
}

export default Login
