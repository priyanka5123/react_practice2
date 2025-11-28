import { useState } from "react";

function Greeting({name}){
    const[toggle, setToggle] = useState(false);
    const toggleName = () =>{
        setToggle(!toggle)
    }
    const items = ["Apple", "Banana", "Mango", "Grapes", "Orange"];
    // const[input, setInput] = useState("")
    
    return (
        <>
        {/* <h2>Hello , {name}</h2> */}
        {/* <input type='text'placeholder="enter your name" value={input} onChange={(e) => setInput(e.target.value)}></input>
        <p>You typed: {input}</p> */}
        <button onClick={toggleName}>{toggle?"Hide Message":"Show Message"}</button>
        {toggle && <h2>Hello, {name}</h2>}
        <ul>{items.map(i=><li key={i}>{i}</li>)}</ul>
        </>
    )
}
export default Greeting;