import { element } from "prop-types";
import React,{useState} from "react";
function Component() {
  
    const [Foods, setFoods] = useState(["Apple","Banana","Orange"]);

    function handleAddFood() {
      const newFood = document.getElementById("food-input").value[0].toUpperCase() + document.getElementById("food-input").value.slice(1)
      
      document.getElementById("food-input").value = ""

      setFoods(F => [...F,newFood])
    }

    function handleRemoveFood(index) {
      document.getElementById("food-input").value = ""
      
      setFoods(Foods.filter((_,i) => i!== index ))
    }

    return(
      <div className="container">
        <h2>List Of Food</h2>
        <ul>
          {Foods.map((food,index) => 
          <li key={index} onClick={() => handleRemoveFood(index)}>{food}</li>
          )}
        </ul>
        <input type="text" name="" id="food-input" placeholder="Enter food name"  />
        <button onClick={handleAddFood}>Add Food</button>

      </div>
    )
    };
export default Component;