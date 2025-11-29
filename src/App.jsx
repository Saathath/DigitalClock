import { useEffect, useState } from 'react'

function App() {
  const [count, setCount] = useState(0)
  const [time, setTime] = useState(0)

 /* 
  useEffect(()=>{
    console.log("updating");
  },[])
*/

  useEffect(()=>{
    const random = Math.floor(Math.random() * 1000);
    const timer = setInterval(()=>{
      console.log(`${random} - Re render`);
    },1000);
    return()=>clearInterval(timer);
  },[])
  

  return (
    <>
      <h1>Count:{count}</h1>
      <h1>Time:{time}</h1>
      <button onClick={()=>setCount((e)=>e+1)}>+</button>
      <button onClick={()=>setCount((e)=>e-1)}>-</button>
      <button onClick={()=>setTime((e)=>e+1)}>T</button>
    </>
  )
}

export default App
