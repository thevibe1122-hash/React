import React,{useState,useEff, useEffect} from 'react';

function MyComponent() {

  const [time , setTime] = useState(new Date())

  useEffect(()=>{
    const IntervalID = setInterval(()=>{
      setTime(new Date())
    },1000)

    return() =>{
      clearInterval(IntervalID)
    }
  },[])

  function FormatTime() {
    let hours = time.getHours()
    const min = time.getMinutes()
    const sec = time.getSeconds()
    const meridian = hours >= 12? "PM":"AM"
    hours = hours % 12 || 12

    return(
      `${PadZero(hours)}:${PadZero(min)}:${PadZero(sec)}:${meridian}`
    )
  }

  function PadZero(number) {
    return (number < 10 ? "0":"") + number
  }


  return (
    <div className='container'>
      <div className='clock'>
        <span>{FormatTime()}</span>
      </div>

    </div>
  );
}


export default MyComponent;