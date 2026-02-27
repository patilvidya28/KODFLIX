# 🎬 KODFLIX - Netflix Clone with React & TMDB API

A modern, fully-responsive Netflix-like streaming platform frontend built with React, Vite, and The Movie Database (TMDB) API.

## 📋 Project Overview

KODFLIX is a feature-rich movie streaming application that replicates Netflix's landing page design and user experience. It displays movies from TMDB API with:

- **Dynamic Hero Section**: Featured movie with backdrop image, title, description, and rating
- **Movie Carousels**: Horizontal scrollable rows for different categories:
  - 🔥 Trending Movies
  - ⭐ Popular Movies
  - 🏆 Top Rated Movies
  - 🎬 Coming Soon
- **Search Functionality**: Real-time movie search
- **Interactive UI**: Hover effects, smooth scrolling animations
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- **Modern Styling**: Dark theme matching Netflix's aesthetic

## 🛠️ Technologies Used

- **React 18**: UI library for building components
- **Vite**: Lightning-fast build tool and dev server
- **Fetch API**: For TMDB API requests
- **CSS3**: Modern styling with animations and transitions
- **TMDB API**: The Movie Database for real movie data

## 📦 Project Structure

```
KODFLIX/
├── src/
│   ├── api/
│   │   └── tmdbAPI.js          # TMDB API helper functions
│   ├── components/
│   │   ├── Header.jsx          # Navigation bar with search
│   │   ├── HeroSection.jsx      # Featured movie section
│   │   ├── MovieCard.jsx        # Individual movie card
│   │   └── MovieRow.jsx         # Horizontal movie carousel
│   ├── styles/
│   │   ├── App.css              # Main app styles
│   │   ├── Header.css           # Header navigation styles
│   │   ├── HeroSection.css       # Hero section styles
│   │   ├── MovieCard.css        # Movie card styles
│   │   └── MovieRow.css         # Movie row carousel styles
│   ├── App.jsx                  # Main App component
│   ├── main.jsx                 # React entry point
│   └── index.css                # Global styles
├── index.html                   # HTML template
├── vite.config.js               # Vite configuration
├── package.json                 # Dependencies and scripts
└── README.md                    # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd KODFLIX
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

### Running the Application

#### Development Mode

Start the development server with hot module replacement:

```bash
npm run dev
```

The app will be available at: **http://localhost:5174/**

#### Production Build

Build the app for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## 🎯 Key Features

### 1. **Dynamic Movie Data**
- Fetches real-time movie data from TMDB API
- Multiple categories including trending, popular, top-rated, and upcoming movies
- High-quality poster and backdrop images

### 2. **Header Navigation**
- Sticky header that changes appearance on scroll
- Search functionality with real-time results
- Navigation links to different sections
- KODFLIX logo with Netflix-inspired branding

### 3. **Hero Section**
- Large featured movie display
- Background image from the featured movie
- Movie title, description, and rating
- Play and More Info buttons
- Smooth animations and overlays

### 4. **Movie Carousels**
- Smooth horizontal scrolling with arrow buttons
- Lazy loading images
- Responsive grid layout
- Category titles with icons

### 5. **Movie Cards**
- Movie poster images
- Hover effects with overlay information
- Rating display with star icons
- Play button on hover
- Movie title and metadata

### 6. **Search Functionality**
- Real-time movie search as you type
- Displays search results in a dedicated row
- Easy navigation between home and search results

### 7. **Responsive Design**
- Works perfectly on all screen sizes
- Desktop (1024px and above)
- Tablet (768px - 1023px)
- Mobile (below 768px)
- Touch-friendly interface

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above - Full layout with all features
- **Tablet**: 768px - 1023px - Optimized for medium screens
- **Mobile**: Below 768px - Compact layout with vertical stacking where needed

## 🎨 Design Features

- **Color Scheme**: Dark theme with Netflix red accents (#E50914)
- **Typography**: Clean, modern sans-serif fonts
- **Animations**: Smooth transitions and scale effects
- **Hover States**: Interactive feedback on all interactive elements
- **Loading States**: Spinner animation while fetching data

## 🔌 API Integration

### TMDB API Configuration

The app uses the following TMDB API endpoints:

- **Trending Movies**: `/trending/movie/week`
- **Popular Movies**: `/movie/popular`
- **Top Rated Movies**: `/movie/top_rated`
- **Upcoming Movies**: `/movie/upcoming`
- **Search**: `/search/movie`

### API Key

API Key: `0e3c3ab35b702f5254626f863b3` (Already configured in `src/api/tmdbAPI.js`)

### Image URLs

- **Base URL**: `https://image.tmdb.org/t/p/w500`
- All poster and backdrop images are fetched from TMDB's CDN

## 📊 Component Hierarchy

```
App (Main Component)
├── Header
│   ├── Logo
│   ├── Navigation Links
│   └── Search Form
├── HeroSection
│   ├── Background Image
│   ├── Title
│   ├── Description
│   ├── Rating
│   └── Buttons (Play, More Info)
├── Main Content
│   ├── MovieRow (Trending)
│   │   └── MovieCard (Multiple)
│   ├── MovieRow (Popular)
│   │   └── MovieCard (Multiple)
│   ├── MovieRow (Top Rated)
│   │   └── MovieCard (Multiple)
│   ├── MovieRow (Coming Soon)
│   │   └── MovieCard (Multiple)
│   └── MovieRow (Search Results - Conditional)
└── Footer
```

## 🔍 Testing the Application

### Data Fetching Verification

1. Open DevTools (F12)
2. Go to Network tab
3. Search for API calls to `api.themoviedb.org`
4. Verify responses contain movie data

### Visual Verification Against Netflix

1. **Header**: Compare navigation and search functionality
2. **Hero Section**: Check featured movie display and overlay effects
3. **Movie Rows**: Verify carousel scrolling and movie card layout
4. **Movie Cards**: Check hover effects and information display
5. **Responsive Design**: Test on different screen sizes

### Performance Testing

1. Check that all images load from TMDB
2. Verify smooth scrolling in carousels
3. Test search functionality responsiveness
4. Check for any console errors

## 🐛 Troubleshooting

### App Not Loading

1. Check if the dev server is running: `npm run dev`
2. Verify Node.js and npm are installed correctly
3. Clear node_modules and reinstall: `rm -rf node_modules && npm install`

### No Movies Displaying

1. Check API key in `src/api/tmdbAPI.js`
2. Open DevTools Network tab and check API responses
3. Verify internet connection
4. Check TMDB API status

### Images Not Loading

1. Verify TMDB API is returning poster paths
2. Check image URLs in Network tab
3. Ensure image base URL is correct: `https://image.tmdb.org/t/p/w500`

### Styling Issues

1. Clear browser cache
2. Hard refresh the page (Ctrl+Shift+R on Windows/Linux, Cmd+Shift+R on Mac)
3. Check CSS files in `src/styles/` folder

## 🎬 Netflix Comparison

### Features Matching Netflix Design

✅ Dark theme with vibrant accent colors
✅ Hero section with featured content
✅ Horizontal scrollable movie carousels
✅ Hover effects on movie cards
✅ Search functionality
✅ Movie information display (title, rating, year)
✅ Responsive layout
✅ Navigation header
✅ Smooth animations and transitions

## 📝 Code Examples

### Fetching Movies

```javascript
const trendingMovies = await getTrendingMovies();
// Returns array of movie objects with title, poster_path, vote_average, etc.
```

### Using Movie Data

```jsx
<MovieRow title="🔥 Trending Now" movies={trendingMovies} />
```

### Handling Search

```javascript
const handleSearch = async (query) => {
  const results = await searchMovies(query);
  setSearchResults(results);
};
```

## 🚀 Future Enhancements

- Movie detail pages with full information
- User ratings and reviews
- Watchlist functionality
- Watch history
- User authentication
- My List feature
- Movie filtering and sorting
- Genre-based browsing
- Dark/Light theme toggle
- Internationalization (i18n)

## 📄 License

This project is created for educational purposes.

## 🤝 Contributing

Feel free to fork and submit pull requests for any improvements!

## 📞 Support

For issues or questions, please check the troubleshooting section or review the component code.

## 🎉 Enjoy Your KODFLIX Experience!

Stream movies beautifully with KODFLIX - Your personal Netflix clone! 🎬🍿

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
