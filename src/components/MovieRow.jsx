import React, { useRef } from "react";
import MovieCard from "./MovieCard";
import "../styles/MovieRow.css";

const MovieRow = ({ title, movies, rowId, isLarge = false }) => {
  const rowRef = useRef(null);

  const scroll = (direction) => {
    const scrollAmount = 400;
    if (direction === "left") {
      rowRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    } else {
      rowRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className={`movie-row ${isLarge ? "large" : ""}`} id={rowId}>
      <h2 className="row-title">{title}</h2>
      <div className="row-container">
        <button
          className="scroll-button left-scroll"
          onClick={() => scroll("left")}
          aria-label="Scroll left"
        >
          ❮
        </button>
        <div className="movies-wrapper" ref={rowRef}>
          {movies && movies.map((movie) => (
            <div key={movie.id} className="movie-item">
              <MovieCard movie={movie} variant={isLarge ? "poster" : "backdrop"} />
            </div>
          ))}
        </div>
        <button
          className="scroll-button right-scroll"
          onClick={() => scroll("right")}
          aria-label="Scroll right"
        >
          ❯
        </button>
      </div>
    </section>
  );
};

export default MovieRow;
