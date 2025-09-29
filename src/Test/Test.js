import React, { useState } from 'react'

const Test = () => {
    const [state,setState]=useState(0);
    const handleIncrement=()=>{
        setState(state+1);
    }
    const handleDecrement=()=>{
        setState(state-1);
    }
  return (
    <div>
      <h1>{state}</h1>
      <button onClick={handleIncrement}>Increment</button>  <br></br>
      <button onClick={handleDecrement}>Decrement</button>
    </div>
  )
}

export default Test