import { useEffect, useState } from "react";

function Counterfetch(){
    const[count,  setCount] = useState(1);
    const[todo, setTodo] = useState(null);

    useEffect(()=>{
        fetch(`https://jsonplaceholder.typicode.com/todos/${count}`)
        .then(res=>res.json())
        .then(data =>setTodo(data));

    },[count]);
    return(
        <>
        <h2>Todo ID: {count}</h2>
        <p>{todo ? todo.title  : "Loading....."}</p>
        <button onClick={()=>setCount(count+1)}>Next Todo</button>
        </>
    );

}
export default Counterfetch;