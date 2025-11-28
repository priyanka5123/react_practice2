import { useEffect, useState } from "react";

function Timer() {
    const [count, setCount] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate loading
        setTimeout(() => {
            setLoading(false);
        }, 1000);

        // Start interval
        const timer = setInterval(() => {
            setCount(prev => prev + 1);
        }, 1000);

        // Cleanup when component unmounts
        return () => clearInterval(timer);

    }, []);

    if (loading) return <p>loading .......</p>;

    return (
        <>
            <h2>Timer Count: {count}</h2>

            <button onClick={() => setCount(count + 1)}>
                Increment Manually
            </button>
        </>
    );
}

export default Timer;
