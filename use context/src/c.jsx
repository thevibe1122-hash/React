//useContext() = react Hook allows you to share values between multiple components
//               without passing props through each level 

import D from "./D"
import { UserContext } from './A';
import React,{useContext} from 'react';


function C() {

  const user = useContext(UserContext)
  return (
    <div className='box'>
      <h1>Component C</h1>
      <h2>{`I see ur still here Mr. ${user}`}</h2>
            <D/>
    </div>
  );
}


export default C;