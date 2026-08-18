import { useState } from "react";

function Search({ onSearch }) {
  const [city, setCity] = useState("");

  return (
    <div className="search">
      <input
        type="text"
        placeholder="Enter city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={() => onSearch(city)}>🔍</button>
    </div>
  );
}

export default Search;