import propTypes from "prop-types";

function UserGreeting(props) {
    propTypes.checkPropTypes(UserGreeting.propTypes, props, 'prop', 'UserGreeting');


    const isloggedIn = props.isloggedIn ?? true;   // falls back only if null/undefined
    const username = props.username || "guest"; // Default value for username is "guest" if not provided
    
    const welcomeMessage = <h1 className="welcome">Welcome back, {username}!</h1> 
    const signUpMessage = <h1 className="signup">Please sign up.</h1>
    return (isloggedIn ? welcomeMessage : signUpMessage)
                                
        
}
UserGreeting.propTypes = {
    isloggedIn: propTypes.bool,
    username: propTypes.string
}


export default UserGreeting