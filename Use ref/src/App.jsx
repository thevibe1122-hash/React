// react hook = special function that lets you “hook into” React features. 
//              For example, useState is a Hook that lets you add React state to function components.

//useState = a Hook that lets you add React state to function components. 
//           Calling useState declares a “state variable”. This is a variable that React will keep track 
//           of between re-renders of the component.

//Useref() = Dosen't cause re-renders when its value changes
//           when you want a component to "remember" some info,
//           but don want it to trigger re-rendering

//           1. Accessing/Interacting with DOM elements
//           2. Handling Focus, Animations, and Transitions
//           3. Managing Timers and Intervals


import Component from "./comp";

function App() {
  
  return(<>
   <Component/>
    </>
  )
}

export default App


