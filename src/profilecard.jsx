import { useState } from "react";

function Card({name,age}){
    const [toggle, setToggle] = useState(false);
    const toggleCard = () =>{
        setToggle(!toggle)
    }
    return(
        <>
        <button onClick={toggleCard}>{toggle?"Hide Card":"Show Card"}</button>
        {toggle && <h2>Name:{name} &nbsp;&nbsp;  Age:{age}</h2>}
        </>
    );

}
export default Card;