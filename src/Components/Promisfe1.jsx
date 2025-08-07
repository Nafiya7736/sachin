import React, { useEffect, useState } from 'react'
import axios from 'axios';

function Promisfe1() {
const[data,setData]=useState([])
const[loading,setLoading]=useState(true);
const[error,setError]=useState("null")


useEffect(()=>{

    fetchData();
},[])


const fetchData=()=>{
axios.get("https://jsonplaceholder.typicode.com/posts")


.then(reasponse=>{

setData(Response.data);
setLoading();

})

.catch(error=>{

    setError(error);
    setLoading();
})


};

if(loading){


    return <p>Loading....</p>
}
if(error){

    return <p>Error: {error.message}</p>
}


  return (
    <div>

<h1>POST</h1>
<ul>

    {data.map(post=>(<li key={post.id}><h2>{post.title}</h2><p>{post.body}</p></li>))}
</ul>

    </div>
  )
}

export default Promisfe1