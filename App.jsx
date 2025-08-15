import React, { useState } from 'react';

const App = () => {
    // --- IMPORTANT: GET YOUR API KEY ---
    // 1. Go to https://www.themoviedb.org/signup
    // 2. Sign up for a free account.
    // 3. Go to your settings and generate an API Key (v3 auth).
    // 4. Replace the placeholder below with your key.
    const API_KEY = "dd9ce77b042270ae38d7a37fe4222ca1";
    
    // State for the search query, movie data, loading status, and errors
    const [query, setQuery] = useState('');
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Function to handle the API call
    const searchMovies = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setMovies([]);

        if (!query) {
            setLoading(false);
            return;
        }

        try {
            const url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`;
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error('Failed to fetch movies. Please try again.');
            }
            
            const data = await response.json();
            setMovies(data.results);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white p-4">
            <header className="text-center my-8">
                <h1 className="text-4xl md:text-6xl font-extrabold text-indigo-400">Movie Search</h1>
                <p className="mt-2 text-lg text-gray-400">Powered by The Movie Database</p>
            </header>

            <form onSubmit={searchMovies} className="flex justify-center my-8">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search for a movie..."
                    className="w-full md:w-1/2 p-3 rounded-l-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-r-lg transition-colors"
                >
                    Search
                </button>
            </form>

            <main className="container mx-auto mt-8">
                {loading && (
                    <p className="text-center text-xl text-indigo-400">Loading...</p>
                )}

                {error && (
                    <p className="text-center text-xl text-red-500">{error}</p>
                )}

                {!loading && !error && movies.length === 0 && query && (
                    <p className="text-center text-xl text-gray-400">No movies found for your search.</p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {movies.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            </main>
        </div>
    );
};

const MovieCard = ({ movie }) => {
    // The Movie Database provides a base URL for images
    const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
    const posterUrl = movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : "https://placehold.co/500x750?text=No+Image";

    return (
        <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden transition-transform transform hover:scale-105">
            <img 
                src={posterUrl} 
                alt={movie.title} 
                className="w-full h-auto object-cover"
            />
            <div className="p-4">
                <h3 className="text-xl font-bold text-indigo-400">{movie.title}</h3>
                <p className="text-gray-400 mt-2">Release Date: {movie.release_date}</p>
            </div>
        </div>
    );
};

export default App;
