import { useState, useEffect } from 'react'
import './App.css'

function App() {

  let [counter , setCounter] = useState(5)

  // let counter = 5;

  const addValue = ()=>{
    // counter = counter + 1;
    // setCounter(counter+1);
    // setCounter(counter+1);
    // setCounter(counter+1);
    // setCounter(counter+1);
    // setCounter(counter+1);
    setCounter((prevCounter)=>{return prevCounter+1;})
    setCounter((prevCounter)=>{return prevCounter+1;})
    setCounter((prevCounter)=>{return prevCounter+1;})
    setCounter((prevCounter)=>{return prevCounter+1;})
    setCounter((prevCounter)=>{return prevCounter+1;})
    
    console.log("click",Math.random(),counter);
  }

  const decreaseValue = ()=>{
    counter = counter - 1;
    setCounter(counter);
    console.log("value decrease",Math.random(),counter);
  }

  return (
    <>
      <h1>chai aur react</h1>
      <h2>Counter Value : {counter}</h2>
      <button
      onClick={addValue}
      >Add Value {counter}</button>
      <br />
      <button
      onClick={decreaseValue}
      >Decrease Value {counter}</button>
      <p>footer : {counter}</p>
    </>
  )
}

export default App
