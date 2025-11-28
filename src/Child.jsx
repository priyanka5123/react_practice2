function Child({updateMessage}){
    return (
        <>
        <h2>Type Message</h2>
        
        <input type="text" placeholder="type message" onChange={(e)=>updateMessage(e.target.value)}></input>
        </>
    )
}
export default Child;