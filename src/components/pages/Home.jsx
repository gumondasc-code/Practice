import Moviecard from "../MovieCard";
import { useState } from "react";

function Home() {
    const movies = [
        { id: 1, title: "Naruto The Movie", released_date: "2004" },
        { id: 2, title: "Bleach The Movie", released_date: "2006" },
        { id: 3, title: "One Piece The Movie", released_date: "2000" },
    ];

    const [searchQuery, setSearchQuery] = useState("");
    const [filteredMovies, setFilteredMovies] = useState([]);

    const handleSearch = (e) => {
        e.preventDefault();
        const results = movies.filter(movie =>
            movie.title.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setFilteredMovies(results);
    }

    const moviesToDisplay = filteredMovies.length > 0 ? filteredMovies : movies;

    return (
        <div className="w-full">
            <form onSubmit={handleSearch} className="mb-8 flex gap-2">
                <input
                    type="text"
                    placeholder="Search movies..."
                    className="flex-1 px-4 py-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button 
                    type="submit" 
                    className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors duration-200"
                >
                    Search
                </button>
            </form>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {moviesToDisplay.map((movie) => (
                    <Moviecard movie={movie} key={movie.id} />
                ))}
            </div>
        </div>
    );
}

export default Home;