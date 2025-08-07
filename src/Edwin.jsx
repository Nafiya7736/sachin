import React, { createContext, useContext, useState } from 'react';

const userContext = createContext();

function Edwin() {
  const [user, setUser] = useState("nafiya");

  return (
    <div>
    
      <userContext.Provider value={user}>
        <h1>hello {user}</h1>
        <Component2 />
      </userContext.Provider>
    </div>
  );
}

function Component2() {
  return (
    <div>
      <Component3 />
    </div>
  );
}

function Component3() {
  
  const user = useContext(userContext);

  return (
    <div>
      <h1>dear {user}</h1>
    </div>
  );
}

export default Edwin;
