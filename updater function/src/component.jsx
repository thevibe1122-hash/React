// Updater function = A function passed as as argument to serState() usually 
//                     ex. setYear(updater function)
//                    Allows for safe Updates based on the previous state
//                    Used w multiple state updates and asynchronous functios
//                    Good practice to use updator function

import React,{useState} from "react";

function Component() {

const [num,setNum]= useState(0)

    const Increment = ()=> {
        setNum(n => n + 1)
        setNum(n => n + 1)
        setNum(n => n + 1)
    }

    const decrement = ()=> {
        setNum(n => n - 1)
        setNum(n => n - 1)
        setNum(n => n - 1)
    }

    const Resest = ()=> {
        setNum(0)
    }
    
    return(
        <>
            <div className="container">
                <h1>
                   <b >COUNTER</b>
                </h1>
                <h2>{num}</h2>
                <button onClick={decrement} >➖</button>
                <button onClick={Resest}>🔁</button>
                <button onClick={Increment}>➕</button>
            </div>
        </>
    )
}

export default Component;