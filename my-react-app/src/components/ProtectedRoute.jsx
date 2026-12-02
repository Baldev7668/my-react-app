// Navigate redirect karne ke liye aur useLocation current URL ke liye import kar rahe hain.
import { Navigate, useLocation } from "react-router-dom";

// Authentication status check karne ke liye custom hook import kar rahe hain.
import { useAuth } from "../context/AuthContext";

// ProtectedRoute component bana rahe hain.
function ProtectedRoute({ children }) {

    // Context se authentication status le rahe hain.
    const { isAuthenticated } = useAuth();

    // User kis URL par jaana chahta tha, uski information le rahe hain.
    const location = useLocation();

    // Agar user login nahi hai toh Login page par redirect karenge.
    if (!isAuthenticated) {

        // Login page ko original requested location bhi bhej rahe hain.
        return (
            <Navigate
                to="/login"
                replace
                state={{ from: location }}
            />
        );
    }

    // Agar user authenticated hai toh protected component render hoga.
    return children;
}

// Component export kar rahe hain.
export default ProtectedRoute;