
import { useState } from "react";
import styles from "./Login.module.css";

// Login service import
import { loginUser } from "../../../services/authService";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";

function Login() {
  // Login successful hone par Dashboard par navigate karenge
  const navigate = useNavigate();

  // Email aur password ki state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Password show/hide karne ki state
  const [showPassword, setShowPassword] = useState(false);

  // Form validation errors
  const [errors, setErrors] = useState({});

  // Login request ki loading state
  const [isLoading, setIsLoading] = useState(false);

  // Login service se aane wala general error
  const [loginError, setLoginError] = useState("");

  // Context se login function
  const { login } = useAuth();

  // Form validation
  const validateForm = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Login form submit function
  const handleLogin = async (e) => {
    e.preventDefault();

    // Purane error messages clear karo
    setLoginError("");
    setErrors({});

    // Validation fail hui toh login request nahi bhejenge
    if (!validateForm()) {
      return;
    }

    try {
      // Login request start hone par loading true
      setIsLoading(true);

      // Login service call
      const response = await loginUser({
        email: email.trim(),
        password,
      });

      // Context mein token aur user details save karo
      login(response.token, response.user);

      // Login successful hone par Dashboard par bhejo
      navigate("/dashboard");
    } catch (err) {
      // Login fail hone par actual error message show karo
      setLoginError(
        err.message || "Login failed. Please try again."
      );
    } finally {
      // Success ho ya failure, loading hamesha band karo
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.loginPage}>
      <div className={styles.loginCard}>

        <div className={styles.header}>
          <h1>Welcome Back</h1>
          <p>Sign in to your admin account</p>
        </div>

        <form onSubmit={handleLogin}>

          {/* Email field */}
          <div className={styles.formGroup}>
            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);

                // Email ka purana error clear karo
                setErrors((prev) => ({
                  ...prev,
                  email: "",
                }));

                setLoginError("");
              }}
            />

            {errors.email && (
              <p className={styles.error}>{errors.email}</p>
            )}
          </div>

          {/* Password field */}
          <div className={styles.formGroup}>
            <label>Password</label>

            <div className={styles.passwordWrapper}>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);

                  // Password ka purana error clear karo
                  setErrors((prev) => ({
                    ...prev,
                    password: "",
                  }));

                  setLoginError("");
                }}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {errors.password && (
              <p className={styles.error}>{errors.password}</p>
            )}
          </div>

          {/* Login service ka error */}
          {loginError && (
            <p className={styles.error}>{loginError}</p>
          )}

          {/* Login button */}
          <button
            type="submit"
            className={styles.loginButton}
            disabled={isLoading}
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default Login;
