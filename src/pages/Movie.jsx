import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios";
import Filter from "../ui/Filter";
import placeholder from "../assets/nomovie.png";

const API_KEY = "55244497";
const API_URL = "https://www.omdbapi.com/";

// Search terms for retrieving multiple movies
const searchTerms = [
  "man",
  "love",
  "sweet",
  "nemo",
  "Star Wars",
  "Fast and Furious",
  "transformers"
];

// Get basic movie information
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

// Get full movie information using IMDb ID
const getMovieDetails = async (id) => {

  const response = await axios.get(API_URL, {
    params: {
      apikey: API_KEY,
      i: id,
      plot: "short"
    }
  });

  if (response.data.Response !== "True") {
    return null;
  }

  return response.data;
};


export default function Movie() {

  const [searchParams] = useSearchParams();

  const search = searchParams.get("search");

  // Store movie information
  const [movies, setMovies] = useState([]);

  // Store loading status
  const [loading, setLoading] = useState(true);

  // Store errors
  const [error, setError] = useState("");

  // Store selected genre
  const [genre, setGenre] = useState("All");


  useEffect(() => {

    let active = true;

    const loadMovies = async () => {

      try {

        setLoading(true);
        setError("");
        setGenre("All");

        let results = [];

        // Get movies based on search
        if (search) {

          results = await getMovies(search);

        } else {

          // Get movies from multiple search terms
          const responses = await Promise.all(
            searchTerms.map(term => getMovies(term))
          );

          results = responses.flat();

        }

        // Remove duplicate movies
        const uniqueMovies = [
          ...new Map(
            results.map(movie => [
              movie.imdbID,
              movie
            ])
          ).values()
        ];

        // Get full details for every movie
        const detailedMovies = await Promise.all(

          uniqueMovies.map(async (movie) => {

            try {

              return await getMovieDetails(movie.imdbID);

            } catch (err) {

              console.error("Movie details error:", err);

              return null;

            }

          })

        );

        // Remove failed movie requests
        const validMovies = detailedMovies.filter(Boolean);

        if (active) {

          setMovies(validMovies);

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


  // Filter movies by genre
  const filteredMovies = movies.filter(movie => {

    // Show every movie when All is selected
    if (genre === "All") return true;

    // Get movie genres and check selected genre
    return movie.Genre
      ?.split(",")
      .map(item => item.trim())
      .includes(genre);

  });


  return (

    <div className="movies">

      <h2 className="filter__title">

        {search
          ? `Search results for: ${search}`
          : "Popular Movies"}

      </h2>


      {/* Genre filter */}
      <Filter
        genre={genre}
        setGenre={setGenre}
      />


      <div className="movie__container">

        {loading ? (

          // Skeleton loading cards
          Array.from({ length: 4 }).map((_, index) => (

            <div className="movie-card" key={index}>

              <div className="movie__img skeleton"></div>

              <div className="movie__title--container">

                <div className="movie__title--skeleton skeleton"></div>

              </div>

            </div>

          ))

        ) : error ? (

          <p>{error}</p>

        ) : filteredMovies.length > 0 ? (

          // Display filtered movies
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

                <h3 className="movie__title">
                  {movie.Title}
                </h3>

              </div>

            </Link>

          ))

        ) : (

          <p>
            {genre === "All"
              ? "No movies found!"
              : `No ${genre} movies found!`}
          </p>

        )}

      </div>

    </div>

  );

}