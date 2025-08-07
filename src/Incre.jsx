import React, { useEffect, useState } from 'react'

function Incre() {


    const[Count,setCount]=useState(0);
    const increment=()=>{

        setCount(Count+1)
    }

    console.log(`Count:${Count}`)

   
useEffect(()=>{

    const a=10;
        const b=20
        const sum=a+b;
        console.log(sum)
},[])
        
     return (
    <div>

<p>Count:{Count}</p>

<button onClick={increment}>click me</button>
    </div>
  )
}

export default Incre