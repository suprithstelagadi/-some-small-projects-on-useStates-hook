import React, { useState } from 'react'

const Toggle1 = () => {

    const [dark, setDark] = useState(false)


    const handleToggle=()=>{
        setDark(!dark);
        console.log(dark)
    }
  return (
    <div style={{
        backgroundColor:dark?"black":"white",
        height:"100vh"
    }}>
        {/* <h3>Light Mode</h3> */}
        

      <h3 style={{color:dark?"white":"black"}}>     {dark?"Dark Mode":" Light Mode"}    </h3>
        <button onClick={handleToggle}>Toggle Theme</button>      
    </div>
  )
}

export default Toggle1
