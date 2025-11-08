
import React,{useContext} from 'react'

import UserContext from '../context/UserContext'

function Profile() {

    const {user} = useContext(UserContext);
    if(!user){
        return (<>Please Login</>)
    }
    else{
        return (
        <>
            <div>welcome : {user.username}</div>
        </>
        
    )
    }
    
}

export default Profile