import React, { useState } from 'react'

const Toggle = () => {
const[toggle , setToggle] = useState(true);

const black =()=>{
    if(toggle === true){
        setToggle(false);
        document.body.style.backgroundColor="black";
    }
    
}

const white =()=>{
    if(toggle === false){
        setToggle(true);
        document.body.style.backgroundColor="white";
    }
    
}

  return (
    <div>
        <button onClick={black}>Dark</button>

        <button onClick={white}>White</button>


      
    </div>
  )
}

export default Toggle
