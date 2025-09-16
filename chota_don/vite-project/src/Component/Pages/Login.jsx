import React, {useEffect, useState,} from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Login = () => {
  let navigator = useNavigate()
 useEffect(()=>{
   
    getData()
 },[])
  const [arr, setarr] = useState([])
 const [existinguser, setexistinguser] = useState({
   email: "",
   password: ""
 });


 const getData = async()=>{
   let res = await axios.get("http://localhost:3000/Users");        
    
  
  setarr(res.data)
  // console.log(arr);
  
 }
// console.log(arr);

const handleSubmit =(e)=> {
  e.preventDefault()
  // console.log("login");
  console.log(existinguser);
  arr.map((el)=>{
    if(el.email == existinguser.email){
      if(el.password == existinguser.password){
        alert("login successfull")
        navigator("/")
        
      }
      
    }
  }
  )
   

  
}

const click = async(e)=> {
  setexistinguser({...existinguser,[e.target.name] : e.target.value})
  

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
