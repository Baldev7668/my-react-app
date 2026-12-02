import { Link } from "react-router-dom"; // React Router ka Link component import kiya

function Navbar() { // Navbar component banaya

    return ( // Navbar ka UI return kiya

        <nav> {/* Navigation menu ka container */}

            <Link to="/">Home</Link> {/* Click karne par Home URL par navigate hoga */}

            <Link to="/about">About</Link> {/* About page par navigate hoga */}

            <Link to="/dashboard">Dashboard</Link> {/* Dashboard page par navigate hoga */}

            <Link to="/users">Users</Link> {/* Users page par navigate hoga */}

        </nav> // JSX mein direct // comment nahi likhna

    ); // Return close kiya

} // Navbar component close kiya

export default Navbar; // Navbar component export kiya