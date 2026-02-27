import React from "react";
import { getBackdropUrl } from "../api/tmdbAPI.js";
import "../styles/HeroSection.css";

const HeroSection = ({ movie }) => {
  if (!movie) return null;

  const title = movie?.title || movie?.name || "Featured";
  const backdropPath = movie?.backdrop_path;
  const overview = movie?.overview || "";
  const voteAverage = typeof movie?.vote_average === "number" ? movie.vote_average : null;
  const releaseDate = movie?.release_date || movie?.first_air_date || "";

  return (
    <section
      className="hero-section"
      style={{
        backgroundImage: `url(${getBackdropUrl(backdropPath)})`,
      }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">{title}</h1>
          <p className="hero-overview">{overview}</p>
          <div className="hero-meta">
            {voteAverage != null && (
              <span className="rating">{voteAverage.toFixed(1)}</span>
            )}
            {releaseDate && <span className="release-date">{releaseDate}</span>}
          </div>
          <div className="hero-buttons">
            <button className="btn btn-play" type="button">
              Play
            </button>
            <button className="btn btn-info" type="button">
              More Info
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
