import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useState } from 'react';
import { useNavigate } from "react-router-dom";
const Search = () => {
  const [search, setSearch] = useState("")
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    navigate(`/movie?search=${encodeURIComponent(search.trim())}`);

  };
  return (

    <div className="search__movie--container">

      <h1 className="movie__search">
        Search Movies
      </h1>

      <div className="search__bar--container">
        <form onSubmit={handleSubmit}>
          <input
            className="search__bar"
            type="text"
            id="searchInput"
            placeholder="Search movies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type='submit'>
            <FontAwesomeIcon icon="magnifying-glass" />
          </button>
        </form>
      </div>

    </div>

  );
};

export default Search;
