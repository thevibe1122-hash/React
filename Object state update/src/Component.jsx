import React,{useState} from "react";
function Component() {
  
    const [car, setCar] = useState({year: 2021, make: "TOYOTA", model: "SUPRA"});

    function handleYearChange(e) {
      setCar((c)=>({...c,year: e.target.value}))
    }

    function handleMakeChange(e) {
      setCar((c)=>({...c,make: e.target.value}))
    }

    function handleModelChange(e) {
      setCar((c)=>({...c,model: e.target.value}))
    }

    return(
      <div className="container">
        <p>Your Fav Car Is: {car.year} {car.make} {car.model} </p>
        <input type="number" value={car.year} onChange={handleYearChange}/><br />
        <input type="text" value={car.make}  onChange={handleMakeChange}/><br />
        <input type="text" value={car.model}  onChange={handleModelChange}/><br />
      </div>
    )
    };
export default Component;