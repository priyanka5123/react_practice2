import { useEffect, useState } from "react";

function ReusableApi({ url, renderitem }) {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!url) {
            setError("No URL provided");
            setLoading(false);
            return;
        }

        fetch(url)
            .then(res => {
                if (!res.ok) {
                    throw new Error("Failed to load data");
                }
                return res.json();
            })
            .then(data => {
                setUsers(data);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, [url]);

    if (loading) return <h3>Loading...</h3>;
    if (error) return <p style={{ color: "red" }}>{error}</p>;

    return (
        <>
            <h2>Users</h2>
            {users.map((item, index) => renderitem(item, index))}
        </>
    );
}

export default ReusableApi;
