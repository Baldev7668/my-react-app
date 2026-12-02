// useLocation aur useNavigate React Router se import kar rahe hain.
import { useLocation, useNavigate } from "react-router-dom";

// Authentication ke liye custom hook import kar rahe hain.
import { useAuth } from "../context/AuthContext";

// React state ke liye useState import kar rahe hain.
import { useState } from "react";

// Login component bana rahe hain.
function Login() {

    // Email input ki value store karne ke liye state.
    const [email, setEmail] = useState("");

    // Password input ki value store karne ke liye state.
    const [password, setPassword] = useState("");

    // Login error message store karne ke liye state.
    const [error, setError] = useState("");

    // Authentication context se login function le rahe hain.
    const { login } = useAuth();

    // Login ke baad programmatically page change karne ke liye.
    const navigate = useNavigate();

    // Previous requested URL ki information lene ke liye.
    const location = useLocation();

    // User ka requested page available ho toh wahi open hoga, warna Dashboard.
    const from = location.state?.from?.pathname || "/dashboard";

    // Login form submit hone par ye function chalega.
    function handleSubmit(event) {

        // Browser ka default form reload behaviour rok rahe hain.
        event.preventDefault();

        // Existing authentication function ko email aur password de rahe hain.
        const success = login(email, password);

        // Agar login successful hai toh requested page par redirect karenge.
        if (success) {

            // User ko uske original page par bhej rahe hain.
            navigate(from, { replace: true });

        } else {

            // Login fail hone par error message show karenge.
            setError("Invalid email or password.");
        }
    }

    // Login page ka UI return kar rahe hain.
    return (

        // Login form ka main container.
        <div>

            {/* Login page ka heading. */}
            <h1>Login</h1>

            {/* Login form submit hone par handleSubmit chalega. */}
            <form onSubmit={handleSubmit}>

                {/* Email input ka label. */}
                <label>Email</label>

                {/* Email input ko React state se control kar rahe hain. */}
                <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Enter email"
                    required
                />

                {/* Password input ka label. */}
                <label>Password</label>

                {/* Password input ko React state se control kar rahe hain. */}
                <input
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter password"
                    required
                />

                {/* Error message sirf tab show hoga jab error available hoga. */}
                {error && <p>{error}</p>}

                {/* Form submit karne ke liye button. */}
                <button type="submit">
                    Login
                </button>

            </form>
        </div>
    );
}

// Login component export kar rahe hain.
export default Login;