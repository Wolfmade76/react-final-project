import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";


const API_KEY = "55244497";
const API_URL = "https://www.omdbapi.com/";

export default function MovieDetails() {

  const { id } = useParams();


  const [movie, setMovie] = useState(null);


  const [loading, setLoading] = useState(true);


  const [error, setError] = useState("");


  useEffect(() => {

    let active = true;

    const fetchMovie = async () => {

      try {

        setLoading(true);
        setError("");


        const response = await axios.get(API_URL, {
          params: {
            apikey: API_KEY,
            i: id,
            plot: "full"
          }
        });


        if (response.data.Response === "True") {

          if (active) {
            setMovie(response.data);
          }

        } else {

          throw new Error(
            response.data.Error || "Movie not found!"
          );

        }

      } catch (err) {

        console.error(err);

        if (active) {
          setError(err.message || "Unable to load movie!");
        }

      } finally {

        if (active) {
          setLoading(false);
        }

      }

    };

    fetchMovie();

    return () => {
      active = false;
    };

  }, [id]);

  if (loading) {
    return (

      <div className="movie__details--container">


        <div className="movie__info">
          <div className="skeleton skeleton-title"></div>
        </div>

        <div className="skeleton skeleton-poster"></div>

        <div className="movie__details">

          {Array.from({ length: 13 }).map((_, index) => (
            <div
              className="skeleton skeleton-text"
              key={index}
            ></div>
          ))}

          <div className="skeleton skeleton-heading"></div>

          <div className="skeleton skeleton-plot"></div>

        </div>

      </div>

    );
  }

  if (error) {
    return <h2>{error}</h2>;
  }
  if (!movie) {
    return <h2>Movie not found!</h2>;
  }

  return (
    <>

      <div className="back__btn--container">
        <Link to="/movie">
          <FontAwesomeIcon icon="arrow-left" className="back__btn" />
        </Link>
      </div>

      <div className="movie__details--container">

        <div className="movie__info">
          <h1>{movie.Title}</h1>
        </div>

        <img
          src={
            movie.Poster && movie.Poster !== "N/A"
              ? movie.Poster
              : "/no-poster.png"
          }
          alt={movie.Title}
        />

        <div className="movie__details">

          <p><strong>Year:</strong> {movie.Year}</p>

          <p><strong>Rated:</strong> {movie.Rated}</p>

          <p><strong>Released:</strong> {movie.Released}</p>

          <p><strong>Runtime:</strong> {movie.Runtime}</p>

          <p><strong>Genre:</strong> {movie.Genre}</p>

          <p><strong>Director:</strong> {movie.Director}</p>

          <p><strong>Writer:</strong> {movie.Writer}</p>

          <p><strong>Actors:</strong> {movie.Actors}</p>

          <p><strong>Language:</strong> {movie.Language}</p>

          <p><strong>Country:</strong> {movie.Country}</p>

          <p><strong>Awards:</strong> {movie.Awards}</p>

          <p><strong>IMDb Rating:</strong> {movie.imdbRating}/10</p>

          <p><strong>IMDb Votes:</strong> {movie.imdbVotes}</p>

          <h2>Plot</h2>

          <p>{movie.Plot}</p>

        </div>

      </div>

    </>
  );

}