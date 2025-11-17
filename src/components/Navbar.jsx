import { Link } from "react-router-dom";

function Navbar() {
    return <nav className = "navbar bg-white px-8 py-4 flex justify-between items-center shadow-md">
        <div className="navbar-brand text-2xl font-bold">
            <Link to="/">MovieApp</Link>
        </div>
        <div className="navbar-links flex gap-3">
            <Link to="/" className="nav-link text-base px-4 py-2 rounded transition-colors duration-200 hover:bg-black/10">Home</Link>
            <Link to="/favorites" className="nav-link text-base px-4 py-2 rounded transition-colors duration-200 hover:bg-black/10">Favorites</Link>
        </div>
    </nav>

}

export default Navbar;