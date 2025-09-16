import React, { useState } from 'react'

const myForm = () => {

    const [name, setName] = useState("")
    const handleSubmit = ()=>{
        event.preventDefault
        console.log("my name:", name);
        
    }
      return (
    <form onSubmit={handleSubmit}>
        <input type="text"
        placeholder='enter your name'
        value={name}
        onChange={(e)=>setName(e.target.value)} />
        
    </form>
  )
}

export default myForm
