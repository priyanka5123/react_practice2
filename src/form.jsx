import { useState } from "react";

function Form(){
    const[name, setName] = useState("Ajay");
    const[age, setAge] = useState(9);
    const[error, setError]=useState("");
    const[message, setMessage]= useState("");
    
    function handleClick(e){
        e.preventDefault();
        // Clear previous messages
        setError("");
        setMessage("");
        if(name == ""){
            setError("Name is required");
            return
        }
        else if(age <= 0){
            setError("Age must be greater than 0");
            return
        }
        else{
            setMessage(`Hello ${name}, you are ${age} years old`)
        }
        
    }

    return(
        <>
        <form onSubmit={handleClick}>
        <input type='text' placeholder="Enter Name: " value={name} onChange={(e)=>setName(e.target.value)}></input>
        <input type='number' placeholder="Enter Age: " value={age} onChange={(e)=>setAge(Number(e.target.value))}></input>
        <button type="submit">submit</button>
        </form>
        {message && <h2>Form submitted</h2>}
        <p>{name} age is {age}</p>
        {/* Display error */}
        {error && <p style={{ color: "red" }}>{error}</p>}

        {/* Display success message */}
        {message && <h2>{message}</h2>}
        </>
    );
}
export default Form;