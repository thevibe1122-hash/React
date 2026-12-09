//useContext() = react Hook allows you to share values between multiple components
//               without passing props through each level 

import { UserContext } from './A';
import React,{useContext} from 'react';

function D() {
  
const user = useContext(UserContext)
  return (
    <div className='box'>
      <h1>Component D</h1>
      <h2>{`bye ${user}`}</h2>
    </div>
  );
}


export default D;