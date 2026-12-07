// onChange = event handler used primarly with form elements
//         ex.<input>,<textarea>,<select>,<radio>
//         Triggers a function every time the value of input changes

import React,{useState} from 'react';

function MyComponent() {

  const [color,setColor] = useState('#ffffff')

  function handleNameChanege(e) {
    setColor(e.target.value)
  }

  return (
    <div className='container'>
      <h1>Color picker</h1>
      <div className='color-display' style={{backgroundColor: color}}>
        <p>Selected Color: {color}</p>
      </div>
      <label htmlFor="">Select a Color</label>
      <input type="color" value={color} onChange={handleNameChanege}/>
    </div>
  );
}

// myComponent.propTypes = {
 
//     };
export default MyComponent;