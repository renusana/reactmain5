// Search bar page

import { useState } from "react";

export default function SearchBar({ onSearch }) {
    const [value, setValue] = useState("");

    const submitHandler = (e) => {
        e.preventDefault();
        onSearch(value);
    };

    return (
        <form onSubmit={submitHandler} style={{ marginTop: "15px" }}>
            <input
                type="text"
                placeholder="Search movie..."
                value={value}
                onChange={(e) => setValue(e.target.value)}
            />{" "}
            <button type="submit"  style={{ backgroundColor: "green", color: "white" }}>Search</button>
        </form>
    );
}
