// props = read-only attributes which are passed from parent to child component
//         a parentq component can pass data to a child component using props.
//         Props are immutable, meaning that they cannot be changed by the child component. 
//         They are used to customize the behavior and appearance of a component based on the data passed from the parent.

import Student from './student';

function App() {
  
  return(<>
    <Student name ="Salah the Vibe" age={21} ID={12345} Is_student={false}/>
    <Student name ="Ahmed the Dream" age={19} ID={14385} Is_student={false}/>
    <Student name ="Karim the Pro" age={20} ID={15678} Is_student={true}/>
    <Student />
    </>
  )
}

export default App


