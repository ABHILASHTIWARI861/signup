import React from 'react';
import Inputs from './input';
function login(props){
    return (
    <div className="form">
     <form action="">
        <Inputs type="text" placeholder="username" />
        <Inputs type="password" placeholder="password" />
        <Inputs type="pass_key" placeholder="Confirm password" />
        <button type="submit">Submit</button>
      </form>
    </div>
    )
}
export default login;