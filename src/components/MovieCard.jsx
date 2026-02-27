import React from "react";
import { getBackdropUrl, getPosterUrl } from "../api/tmdbAPI.js";
import "../styles/MovieCard.css";

const MovieCard = ({ movie, variant = "backdrop" }) => {
  const title = movie?.title || movie?.name || "Untitled";
  const posterPath = movie?.poster_path;
  const backdropPath = movie?.backdrop_path;
  const voteAverage = typeof movie?.vote_average === "number" ? movie.vote_average : null;

  const imageUrl =
    variant === "poster"
      ? getPosterUrl(posterPath)
      : getBackdropUrl(backdropPath) || getPosterUrl(posterPath);

  return (
    <div className={`movie-card ${variant === "poster" ? "poster" : "backdrop"}`}>
      <div className="movie-card-image">
        {imageUrl ? (
          <img src={imageUrl} alt={title} loading="lazy" />
        ) : (
          <div className="movie-card-fallback" aria-label={title}>
            <span className="movie-card-fallback-title">{title}</span>
          </div>
        )}
        <div className="movie-card-overlay">
          <div className="movie-info">
            <h3 className="movie-title">{title}</h3>
            {voteAverage != null && (
              <div className="movie-rating">
                <span className="rating">{voteAverage.toFixed(1)}</span>
              </div>
            )}
            <button className="play-button" type="button">
              Play
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
