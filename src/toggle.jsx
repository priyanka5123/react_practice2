import { useState } from "react";

function ToggleMessage({mes}){
    const[toggle, setToggle] = useState(false);
    const togglemes = ()=>{
        setToggle(!toggle);
    }
    return(
        <>
        <button onClick={togglemes}>{toggle?"HideMessage":"Show Message"}</button>
        {toggle && <h2>{mes}</h2>}
        </>

    );
}
export default ToggleMessage;