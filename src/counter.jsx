import { useEffect, useState } from "react";

function Counter(){
const[count, setCount] = useState(0);
useEffect(()=>{
    console.log("Counter Updated")
},[count]

);
return(
    <>
    <p>Count: {count}</p>
    <p>{count%2 === 0 ? "Even no":"Odd no"}</p>
    <button onClick={()=>setCount(count+1)}>Increment</button>
    <button onClick={()=>setCount(count-1)}>Decrement</button>
    </>
)


}
export default Counter;