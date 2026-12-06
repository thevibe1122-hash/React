import React,{useState} from "react";

function Counter() {

    const [num,setNum]= useState(0)

    const Increment = ()=> {
        setNum(num+1)
    }

    const decrement = ()=> {
        setNum(num-1)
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
export default Counter;