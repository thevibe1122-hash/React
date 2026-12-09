import React,{useState,useRef, useEffect} from 'react';

function MyComponent() {

  const [isRunning,setIsRunning] = useState(false)
  const [elapsedTime,setElapsedTime] = useState(0)
  const IntervalIDref = useRef(null)
  const StartTimeRef = useRef(0)

  useEffect(()=>{
    if (isRunning) {

     IntervalIDref.current = setInterval(() => {
        setElapsedTime(Date.now() - StartTimeRef.current)
      }, 10);

    return()=>{
      clearInterval(IntervalIDref.current)
    }
    }
  },[isRunning])

  function start() {
    setIsRunning(true)
    StartTimeRef.current = Date.now() - elapsedTime
    console.log(StartTimeRef.current)
  }

  function reset() {
    setElapsedTime(0)
    setIsRunning(false)
  }

  function stop() {
    setIsRunning(false)
  }

  function format() {
    let hours = Math.floor(elapsedTime/(1000*60*60))
    let minuts = Math.floor(elapsedTime/(1000*60) % 60)
    let seconds = Math.floor(elapsedTime/(1000) % 60 )
    let miliseconds = Math.floor(elapsedTime % 99)

    hours = String(hours).padStart(2,0)
    minuts = String(minuts).padStart(2,0)
    seconds = String(seconds).padStart(2,0)
    miliseconds = String(miliseconds).padStart(2,0)

    if (hours !== "00") {
      return `${hours}:${minuts}:${seconds}:${miliseconds}`
    }
    else{
      return `${minuts}:${seconds}:${miliseconds}`
    }

    
  }
  return (
    <div className='stop-watch'>
      <div className='display'>{format()}</div>
      <div className='controls'>
        <button onClick={start} className='start'>Star</button>
        <button onClick={reset} className='reset'>reset</button>
        <button onClick={stop} className='stop'>stop</button>
      </div>
    </div>
  );
}


export default MyComponent;