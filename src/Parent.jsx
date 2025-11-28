import { useState } from "react";
import Child from "./Child";
function Parent(){
    const[mes, setMes] = useState("");
    return (
        <>
        <Child updateMessage={setMes}/>
        <p>Chiled typed: {mes}</p>
        </>
    )
}
export default Parent;