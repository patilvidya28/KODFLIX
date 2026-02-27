import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import MovieRow from "./components/MovieRow";
import {
  getTrending,
  getNetflixOriginals,
  getPopularMovies,
  getTopRatedMovies,
  getMoviesByGenre,
  searchMovies,
} from "./api/tmdbAPI";
import "./styles/App.css";

function App() {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [originals, setOriginals] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [actionMovies, setActionMovies] = useState([]);
  const [comedyMovies, setComedyMovies] = useState([]);
  const [horrorMovies, setHorrorMovies] = useState([]);
  const [romanceMovies, setRomanceMovies] = useState([]);
  const [documentaries, setDocumentaries] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [heroMovie, setHeroMovie] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch all movies on component mount
  useEffect(() => {
    const fetchAllMovies = async () => {
      setLoading(true);
      try {
        const [
          trending,
          originalsData,
          popular,
          topRated,
          action,
          comedy,
          horror,
          romance,
          docs,
        ] = await Promise.all([
          getTrending(),
          getNetflixOriginals(),
          getPopularMovies(),
          getTopRatedMovies(),
          getMoviesByGenre(28),
          getMoviesByGenre(35),
          getMoviesByGenre(27),
          getMoviesByGenre(10749),
          getMoviesByGenre(99),
        ]);

        setTrendingMovies(trending);
        setOriginals(originalsData);
        setPopularMovies(popular);
        setTopRatedMovies(topRated);
        setActionMovies(action);
        setComedyMovies(comedy);
        setHorrorMovies(horror);
        setRomanceMovies(romance);
        setDocumentaries(docs);

        // Set hero movie to first trending movie
        const withBackdrop = (trending || []).filter((m) => m?.backdrop_path);
        if (withBackdrop.length > 0) {
          setHeroMovie(withBackdrop[Math.floor(Math.random() * withBackdrop.length)]);
        } else if (trending.length > 0) {
          setHeroMovie(trending[0]);
        }
      } catch (error) {
        console.error("Error fetching movies:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllMovies();
  }, []);

  // Handle search
  const handleSearch = async (query) => {
    if (query.trim().length === 0) {
      setIsSearching(false);
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    try {
      const results = await searchMovies(query);
      setSearchResults(results);
    } catch (error) {
      console.error("Error searching movies:", error);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading KODFLIX...</p>
      </div>
    );
  }

  return (
    <div className="app">
      <Header onSearch={handleSearch} />

      {heroMovie && <HeroSection movie={heroMovie} />}

      <main className="main-content">
        {isSearching && searchResults.length > 0 ? (
          <MovieRow title="Search Results" movies={searchResults} rowId="search" />
        ) : (
          <>
            {trendingMovies.length > 0 && (
              <MovieRow title="Trending Now" movies={trendingMovies} rowId="trending" />
            )}
            {originals.length > 0 && (
              <MovieRow
                title="KODFLIX Originals"
                movies={originals}
                rowId="originals"
                isLarge
              />
            )}
            {popularMovies.length > 0 && (
              <MovieRow title="Popular on KODFLIX" movies={popularMovies} rowId="popular" />
            )}
            {topRatedMovies.length > 0 && (
              <MovieRow title="Top Rated" movies={topRatedMovies} rowId="top-rated" />
            )}
            {actionMovies.length > 0 && (
              <MovieRow title="Action Movies" movies={actionMovies} rowId="action" />
            )}
            {comedyMovies.length > 0 && (
              <MovieRow title="Comedies" movies={comedyMovies} rowId="comedy" />
            )}
            {horrorMovies.length > 0 && (
              <MovieRow title="Horror" movies={horrorMovies} rowId="horror" />
            )}
            {romanceMovies.length > 0 && (
              <MovieRow title="Romance" movies={romanceMovies} rowId="romance" />
            )}
            {documentaries.length > 0 && (
              <MovieRow title="Documentaries" movies={documentaries} rowId="docs" />
            )}
          </>
        )}
      </main>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} KODFLIX</p>
        <p>Data powered by TMDB</p>
      </footer>
    </div>
  );
}

export default App;
