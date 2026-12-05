// props = read-only attributes which are passed from parent to child component
//         a parentq component can pass data to a child component using props.
//         Props are immutable, meaning that they cannot be changed by the child component. 
//         They are used to customize the behavior and appearance of a component based on the data passed from the parent.

import Button from './button.jsx';
import Pfp from './pfp.jsx';

function App() {
  
  return(<>
    <Button />
    <Pfp />
    </>
  )
}

export default App


