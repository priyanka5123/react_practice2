import { useEffect, useState } from "react";

function Api(){
    const[posts, setPosts] = useState([]);
    const[loading, setLoading] = useState(true);
    const[error, setError] = useState("");

    useEffect(() =>{
        fetch("https://jsonplaceholder.typicode.com/posts")
        .then(res => {
            if (!res.ok){
                throw new Error("Failed to load posts");
            }
            return res.json()})
        .then(data =>{
            setPosts(data);
            setLoading(false);

        })
        .catch(err=>{
            setError(err.message);
            setLoading(false);
        });
    }, []);

    if (loading) return <h3>Loading posts...</h3>

    
    return(
    <>
    <h2>Posts</h2>
    <ol>
        {posts.map(p => (
            <li key={p.id}>{p.title}</li>
        ))}
    </ol>
    {error && <p style={{color:"red"}}>{error}</p>}

    </>);
}
export default Api;