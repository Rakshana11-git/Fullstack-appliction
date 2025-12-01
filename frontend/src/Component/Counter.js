import React,{ useState } from 'react'

const Counter = () => {
    const [data,setData]=useState(0);
    const handleDecreament=()=>{
        setData(data-1)
    }
    console.log(data)
  return (
    <div>
        <h1>count:{data}</h1>
        <button onClick={handleDecreament}>Decreament</button>
    </div>
  )
}

export default Counter