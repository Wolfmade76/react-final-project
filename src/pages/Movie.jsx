import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios";
import Filter from "../ui/Filter";
import placeholder from "../assets/nomovie.png";

const API_KEY = "55244497";
const API_URL = "https://www.omdbapi.com/";

const searchTerms = [
  "man",
  "love",
  "sweet",
  "nemo",
  "Star Wars",
  "Fast and Furious",
  "transformers"
];


const getMovies = async (term) => {
  const response = await axios.get(API_URL, {
    params: {
      apikey: API_KEY,
      s: term,
      type: "movie"
    }
  });

  if (response.data.Response !== "True") {
    return [];
  }

  return response.data.Search;
};

export default function Movie() {


  const [searchParams] = useSearchParams();
  const search = searchParams.get("search");

  const [movies, setMovies] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [genre, setGenre] = useState("All");

  useEffect(() => {

    let active = true;

    const loadMovies = async () => {

      try {
        setLoading(true);
        setError("");
        setGenre("All");

        let results = [];

        if (search) {
          results = await getMovies(search);
        } else {
          const responses = await Promise.all(
            searchTerms.map(term => getMovies(term))
          );

          results = responses.flat();
        }

        const uniqueMovies = [
          ...new Map(
            results.map(movie => [
              movie.imdbID,
              movie
            ])
          ).values()
        ];

        if (active) {
          setMovies(uniqueMovies);

          if (uniqueMovies.length === 0) {
            setError("No movies found!");
          }
        }

      } catch (err) {

        console.error(err);

        if (active) {
          setError("Something went wrong!");
        }

      } finally {

        if (active) {
          setLoading(false);
        }

      }
    };

    loadMovies();

    return () => {
      active = false;
    };

  }, [search]);

  const filteredMovies = movies.filter(movie => {

    if (genre === "All") return true;

    return movie.Genre?.split(", ").includes(genre);

  });

  return (

    <div className="movies">

      <h2 className="filter__title">
        {search
          ? `Search results for: ${search}`
          : "Popular Movies"}
      </h2>

      <Filter
        genre={genre}
        setGenre={setGenre}
      />

      <div className="movie__container">

        {loading ? (

          Array.from({ length: 4 }).map((_, index) => (

            <div className="movie-card" key={index}>

              <div className="movie__img skeleton"></div>

              <div className="movie__title--container">
                <h3 className="movie__title skeleton"></h3>
              </div>

            </div>

          ))

        ) : (

          filteredMovies.map(movie => (

            <Link
              to={`/movie-details/${movie.imdbID}`}
              className="movie-card"
              key={movie.imdbID}
            >

              <img
                src={
                  movie.Poster && movie.Poster !== "N/A"
                    ? movie.Poster
                    : placeholder
                }
                alt={movie.Title}
                className={
                  movie.Poster && movie.Poster !== "N/A"
                    ? "movie__img"
                    : "movie__placeholder"
                }
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = placeholder;
                  e.currentTarget.className = "movie__placeholder";
                }}
              />

              <div className="movie__title--container">
                <h3 className="movie__title">{movie.Title}</h3>
              </div>

            </Link>

          ))

        )}

      </div>

      {!loading && error && <p>{error}</p>}

    </div>

  );

}