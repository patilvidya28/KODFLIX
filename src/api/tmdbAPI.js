// TMDB API configuration
// Note: This is a client-side app. TMDB v3 API keys will be visible in the browser.
const API_KEY =
  import.meta.env.VITE_TMDB_API_KEY || "0e3c3ab35b702f5254626f863b3ec713";
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL_W500 = "https://image.tmdb.org/t/p/w500";
const IMAGE_BASE_URL_W1280 = "https://image.tmdb.org/t/p/w1280";

const withKey = (url) => {
  const join = url.includes("?") ? "&" : "?";
  return `${url}${join}api_key=${API_KEY}&language=en-US&include_adult=false`;
};

const fetchJson = async (url) => {
  const response = await fetch(withKey(url));
  if (!response.ok) {
    throw new Error(`TMDB request failed: ${response.status} ${response.statusText}`);
  }
  return response.json();
};

// Fetch trending (movies + TV)
export const getTrending = async () => {
  try {
    const data = await fetchJson(`${BASE_URL}/trending/all/week`);
    return data.results || [];
  } catch (error) {
    console.error("Error fetching trending:", error);
    return [];
  }
};

// Fetch Netflix Originals (TV)
export const getNetflixOriginals = async () => {
  try {
    const data = await fetchJson(`${BASE_URL}/discover/tv?with_networks=213&sort_by=popularity.desc`);
    return data.results || [];
  } catch (error) {
    console.error("Error fetching Netflix originals:", error);
    return [];
  }
};

// Fetch popular movies
export const getPopularMovies = async () => {
  try {
    const data = await fetchJson(`${BASE_URL}/movie/popular`);
    return data.results || [];
  } catch (error) {
    console.error("Error fetching popular movies:", error);
    return [];
  }
};

// Fetch top rated movies
export const getTopRatedMovies = async () => {
  try {
    const data = await fetchJson(`${BASE_URL}/movie/top_rated`);
    return data.results || [];
  } catch (error) {
    console.error("Error fetching top rated movies:", error);
    return [];
  }
};

// Fetch upcoming movies
export const getUpcomingMovies = async () => {
  try {
    const data = await fetchJson(`${BASE_URL}/movie/upcoming`);
    return data.results || [];
  } catch (error) {
    console.error("Error fetching upcoming movies:", error);
    return [];
  }
};

// Discover movies by genre
export const getMoviesByGenre = async (genreId) => {
  try {
    const data = await fetchJson(
      `${BASE_URL}/discover/movie?sort_by=popularity.desc&with_genres=${genreId}`
    );
    return data.results || [];
  } catch (error) {
    console.error("Error fetching movies by genre:", error);
    return [];
  }
};

// Search movies
export const searchMovies = async (query) => {
  try {
    const data = await fetchJson(
      `${BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
    );
    return data.results || [];
  } catch (error) {
    console.error("Error searching movies:", error);
    return [];
  }
};

// Format image URL
export const getPosterUrl = (path) => {
  if (!path) return "";
  return `${IMAGE_BASE_URL_W500}${path}`;
};

export const getBackdropUrl = (path) => {
  if (!path) return "";
  return `${IMAGE_BASE_URL_W1280}${path}`;
};

export { IMAGE_BASE_URL_W500, IMAGE_BASE_URL_W1280 };
