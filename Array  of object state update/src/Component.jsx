
import { element } from "prop-types";
import React,{useState} from "react";
function Component() {
  
    const [Cars, setCar] = useState([]);
    const [CarYear, setCarYear] = useState(new Date().getFullYear());
    const [CarMake, setCarMake] = useState("");
    const [CarModel, setCarModel] = useState("");

    function handleAddCar() {
      const newCar = {year: CarYear, make: CarMake, model:CarModel}
      setCar(C => [...C,newCar])
      setCarYear(new Date().getFullYear())
      setCarMake("")
      setCarModel("")
    }

    function handleRemoveCar(index) {
      setCar(c=> c.filter( (_,i) =>i !== index))
    }

    function handleYearChange(e) {
      setCarYear(e.target.value)
    }

    function handleMakeChange(e) {
      setCarMake(e.target.value)
    }

    function handleModelChange(e) {
      setCarModel(e.target.value)
    }

    return(
      <div className="container">
          <h2>List Of Car Object</h2>
          <ul>
              {Cars.map((car,index)=> 

                  <li key={index} onClick={()=>{handleRemoveCar(index)}}>
                    {car.year} {car.make} {car.model}
                  </li>  )}
          </ul>
          <input type="number" value={CarYear}  onChange={handleYearChange}/> <br />
          <input type="text" value={CarMake}  onChange={handleMakeChange} placeholder="Enter car make"/> <br />
          <input type="text" value={CarModel}  onChange={handleModelChange} placeholder="Enter car model"/> <br />
          <button onClick={handleAddCar}>Add Car</button>
      </div>
    )
    };
export default Component;