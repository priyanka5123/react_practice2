function TodoList(){
    const todos = ["Buy milk", "Walk dog", "Read book"];
return(
    <>
    <ul>
        {todos.map((todo, index)=>(
            <li key={index}>{todo}</li>
        ))}
    </ul>
    </>
);
}
export default TodoList;