import React,{useState} from "react";

function Component() {

    const [name, setName] = useState("Guest");
    const [age , setAge] = useState(0)
    const  [IsEmployed,setIsEmployed] = useState(true)

    const UpdateName = () => {
        setName(name === "John" ? "Doe" : "John");
    }

    const IncrementAge = () => {
        setAge (age >= 10? 0: age+1)
    }

    const EmploymentStatuse = () => {
        setIsEmployed(!IsEmployed)
    }

    
    return(
        <>
            <div>
                <h1>
                    My name is {name} and I'm {age} years old
                    is_employed: {(IsEmployed) ? "yes" : "no"}
                </h1>
                <button onClick={UpdateName} >Change Name</button>
                <button onClick={IncrementAge}>Increase Age</button>
                <button onClick={EmploymentStatuse}>change employment statuse</button>
            </div>
        </>
    )

}
export default Component;