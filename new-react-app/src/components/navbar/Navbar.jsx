import { useContext } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "../../context/ThemeContext";
import './navbar.css';

function Navbar() {
    const { theme, toggleTheme } = useContext(ThemeContext); 

    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <Link to='/'>CoursePortal</Link>
            </div>
            <div className="navbar-links">
                <Link to='/'>Dashboard</Link>
                <Link to='/login'>Login</Link>
                <Link to='/signup' className="btn-signup">Signup</Link>
                <button className="theme-toggle-btn" onClick={toggleTheme}>
                    {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
                </button>
            </div>
        </nav>
    )
}

export default Navbar;