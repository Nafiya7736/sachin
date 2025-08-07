import React from 'react'

function Screen(props) {

    if(props.isLoggedIn){

return <p>wlcome user!</p>;

    }
    else{

        return <p>please logged in</p>;
    }
 
}

export default Screen