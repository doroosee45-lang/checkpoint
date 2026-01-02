import React from "react";
import "./Search.css";

const Search = ({ searchTitle, setSearchTitle }) => {
  return (
    <div className="search-floating">
      <input
        type="text"
        placeholder="🎬 Rechercher un film..."
        value={searchTitle}
        onChange={(e) => setSearchTitle(e.target.value)}
      />
    </div>
  );
};

export default Search;
