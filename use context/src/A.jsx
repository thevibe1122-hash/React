//useContext() = react Hook allows you to share values between multiple components
//               without passing props through each level 

// PROVIDER COMPONENT
// 1. import {createContext} from react
// 2. export const Mycontext = createContext()
// 3. <MyContext.Provider value = {value}
//          <child />
//      </ Mycontext.Provider>


import B from "./B"
import React,{useState,createContext} from 'react';

export const UserContext = createContext();

function A() {
  
  const [user, setUser] = useState("Salah the Vibe")

  return (
  <div className='box'>
      <h1>Component A</h1> 
      <h2>{`hello ${user}`}</h2>
      <UserContext.Provider value = {user}>
        <B/>
      </UserContext.Provider>
      
    </div>

  );
}


export default A;