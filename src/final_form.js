import React from 'react';
import Login from './login';

const is_login = true;

function final_form(){
    if(is_login){
        return (
            <Login />
        )
    }
    else{
        return (
            <h1>Sign up page</h1>
        )
    }
}


function App(){
    return (
        final_form()
    )
}



export default App;