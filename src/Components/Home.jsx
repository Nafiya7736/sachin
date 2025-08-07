import React from 'react'
import { useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate(); 

  function handleClick() {
    navigate('/login', {
      state: {
        name: "sachin",
        age: 21
      }
    });
  }

  return (
    <div>
      <h1>This is a home page</h1>
      <button onClick={handleClick}>Go to Login</button>
    </div>
  )
}

export default Home;
