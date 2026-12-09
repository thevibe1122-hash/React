// useEffect() = React hook that tells react Do some code when (pick one)
//               This component re renders
//               This component mounts
//               The state of value                   

//useEffect(fun , [dependencies])

//1. useEffect(() => {})---------------------- Runs after every re-render
//2. useEffect(() => {},[])------------------- Runs only on mount
//3. useEffect(() => {},[value])---------------Runs on mount + value change

// USES
//1.Event Listners
//2.DOM manipulation
//3.Subscriptions (real-time updates)
//4.Fetching Data from AIP
//5.Clean up when a component unmount]

import React,{useState,useEffect} from "react"
function Component() {

    const [count,setCoun] = useState(0)
    const [color,setColor] = useState('green')

    const [width,setWidth] = useState(window.innerWidth)
    const [height,setHeight] = useState(window.innerHeight)

    useEffect(()=> {
        document.title = `count: ${count} ${color}`
    },[count,color])

    useEffect(()=> {
        window.addEventListener('resize',handleResize)
        console.log('EL Added')

        return() => {
            window.removeEventListener('resize',handleResize)
            console.log(`EL removed`)
        }
    },[])
    

    function AddCount() {
        setCoun(c => c+1)
    }

    function SubCount() {
        setCoun(c => c-1)
    }

    function ChangeColor() {
        setColor(c => c ===`green`?`red`:`green`)
    }

    function handleResize() {
        setWidth(window.innerWidth)
        setHeight(window.innerHeight)
    }
    
    return(
        <>
            <p>Window Width: {width}px</p>
            <p>Window Height: {height}px</p>
          <p style={{color: color}}>count: {count}</p>
          <button onClick={AddCount}>Add</button>
          <button onClick={SubCount}>Sub</button><br />
          <button onClick={ChangeColor}>Change Color</button>
        </>
    )
}

export default Component;