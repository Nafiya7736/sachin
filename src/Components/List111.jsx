import React from 'react'

function List111() {

    const cars=[

        {id:1,brand:'Ford'},
        {id:2,brand:"toyota"},
        {id:3,brand:"bmw"},
         {id:4,brand:'ford'}
    ];
   
  return (
    <div>

{cars.map(i=>(i.brand==="ford")?<p>this is ford</p>:<p>this is not ford</p>)}

    </div>
  )
}

export default List111