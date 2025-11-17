function Moviecard({movie}){

    function favoritesOn() {
        alert("Added to favorites!");
    }

    return (
        <div className="group relative bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <div className="relative w-full pb-[150%] bg-gray-700">
                <img 
                    className="absolute inset-0 w-full h-full object-cover" 
                    src={movie.url || "/placeholder.png"} 
                    alt={movie.title}
                />
                <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-black opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-4">
                    <button 
                        className="bg-red-600 hover:bg-red-700 text-white p-3 rounded-full transition-colors duration-200 transform scale-0 group-hover:scale-100" 
                        onClick={favoritesOn}
                    > 
                        ❤
                    </button>
                </div>
            </div>
            <div className="p-4">
                <h3 className="text-white font-bold text-lg truncate hover:text-red-500 transition-colors">{movie.title}</h3>
                <p className="text-gray-400 text-sm mt-1">{movie.released_date}</p>
            </div>
        </div>    
    )
}

export default Moviecard;