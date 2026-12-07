
import { useState } from "react";
import styles from "./Login.module.css";

// Login service import kar rahe hain
import { loginUser } from "../../../services/authService";

import { useNavigate } from "react-router-dom";

import { useAuth } from "../../../context/AuthContext";

function Login() {

    // Page change karne ke liye navigate function
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  // Login request ka loading status
  const [isLoading, setIsLoading] = useState(false);

  // Backend/service se aane wala login error
  const [loginError, setLoginError] = useState("");

  // Successful login ka message
  const [successMessage, setSuccessMessage] = useState("");

  // Context se login function le rahe hain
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

  // Login form submit
  const handleLogin = async (e) => {
    e.preventDefault();

    // Purane messages clear karo
    setLoginError("");
    setSuccessMessage("");

    // Validation fail hui toh request mat bhejo
    if (!validateForm()) {
      return;
    }

    try {
      // Loading start
      setIsLoading(true);

      // Login service call
      const response = await loginUser({
        email,
        password,
      });

         // Context ke login function ko token aur user details do
     login(response.token, response.user);

      // Login successful hone par Dashboard par bhejo
      navigate("/dashboard");

      // Successful response handle karo
      console.log("Login Response:", response);

setSuccessMessage("Login successful! Welcome " + response.user.name);
    } catch (error) {
      // Login fail hone par error show karo
      setLoginError(error.message);
    } finally {
      // Request complete hone par loading band karo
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
                setErrors((prev) => ({ ...prev, email: "" }));
                setLoginError("");
                setSuccessMessage("");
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
                  setErrors((prev) => ({ ...prev, password: "" }));
                  setLoginError("");
                  setSuccessMessage("");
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

          {/* Login API error */}
          {loginError && (
            <p className={styles.error}>{loginError}</p>
          )}

          {/* Login success message */}
          {successMessage && (
            <p className={styles.success}>{successMessage}</p>
          )}

          {/* Submit button */}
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
