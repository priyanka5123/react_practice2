import { useState } from "react";

function Search() {
    const [search, setSearch] = useState("");
    const Items = ["Apple", "Banana", "Orange", "Pineapple", "Grapes"];

    return (
        <>
            <input
                type="text"
                placeholder="type to search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <ul>
                {Items.filter(i => i.toLowerCase().includes(search.toLowerCase())
            ).map(filtereditem =>(
                <li key={filtereditem}>{filtereditem}</li>
            )

            )}
            </ul>

            {/* Optional: No items found message */}
            {Items.filter(item =>
                item.toLowerCase().includes(search.toLowerCase())
            ).length === 0 && <p>No items found</p>}
        </>
    );
}

export default Search;
