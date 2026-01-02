import React from "react";
import { Link } from "react-router-dom";
import "./MovieCard.css";

const MovieCard = ({ movie }) => {
  return (
    <Link to={`/movie/${movie.id}`} className="movie-link">
      <div className="movie-card">
        <div className="image-split">
          <img src={movie.image} className="img img-left" alt={movie.title} />
          <img src={movie.image} className="img img-right" alt={movie.title} />
        </div>
        <div className="content">
          <h3>{movie.title}</h3>
          <p>{movie.description}</p>
          <span className="rating">⭐ {movie.rating}</span>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
