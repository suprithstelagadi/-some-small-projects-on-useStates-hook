// import React from 'react'

// const States = () => {

//     let count = 0;

//     const handleclick=()=>{
//       count = count + 1;
//       console.log(count);
//     }

//   return (
//     <div>
//        <h1>Count is {count}</h1>
//         <button onClick={handleclick}>Add Me</button>
//     </div>
//   )
// }

// export default States

import { useState } from "react";

 
const States = () => {

  const[count ,setCount] = useState(0);

  const add = () => {
    setCount(count+1);

    console.log(count)
  };

  const sub=()=>{
    setCount(count-1);
  }

  const reset=()=>{
   setCount(0)
  }


  return (
    <div>
      <h1>Count is {count}</h1>
      <button onClick={add}>Add</button>
      <button onClick={reset}>Reset</button>
      <button onClick={sub}>Sub</button>
    </div>
  );
};

export default States;
