//useContext() = react Hook allows you to share values between multiple components
//               without passing props through each level 


//CONSUMER COMPONENT
//1. import React {useContext} from react;
//   import {mycontext} from ./componentA
//2.const value - useContext{myContext}


import C from "./c"
import React,{useState} from 'react';

function B() {
  


  return (
    <div className='box'>
      <h1>Component B</h1>
      <C/>
    </div>
  );
}


export default B;