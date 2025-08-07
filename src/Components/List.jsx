import React from 'react'

function List() {

    const  car=[{id:1,brand:'ford'},

                {id:2,brand:'bmw'},
                {id:3,brand:'ford'},

                {id:4,brand:'audi'}
    ];
    
  return (
    <div>

       {car.map(i=>(i.brand==="ford"?<p key={i.id}>this is ford</p>:<p key={i.id}>this is not ford</p>))} 
        
    </div>
  )
}

export default List