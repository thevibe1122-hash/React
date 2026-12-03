//conditional rendering = is used to render components or elements based on a condition. 
//                        allows you to display different content or components depending on the state or props of your application. 
//                        In React, conditional rendering can be achieved using JavaScript operators like if statements, ternary operators, and logical && operator.

import UserGreeting from './user_greeting.jsx';

function App() {
  
  return(<>
    <UserGreeting isloggedIn={false} username="Alice" />
     <UserGreeting  />

    </>
  )
}

export default App
