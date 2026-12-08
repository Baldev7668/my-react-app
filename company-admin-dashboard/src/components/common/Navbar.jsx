
import styles from "./Navbar.module.css";

import { useNavigate } from "react-router-dom";

// Authentication Context import
import { useAuth } from "../../context/AuthContext";

// Navbar component
function Navbar() {

  // Page navigation ke liye
  const navigate = useNavigate();

  // AuthContext se user details aur logout function
  const { user, logout } = useAuth();

  // Logout function
  const handleLogout = () => {

    // Context aur localStorage dono se authentication clear karo
    logout();

    // Login page par redirect karo
    navigate("/login", { replace: true });
  };

  return (
    <header className={styles.navbar}>

      {/* Left side par page ka title */}
      <div>
        <h2>Dashboard</h2>

        {/* Actual logged-in user ka naam */}
        <p>Welcome back, {user?.name || "Admin"}!</p>
      </div>

      {/* Right side par notification aur profile */}
      <div className={styles.rightSection}>

        {/* Notification icon */}
        <button
          type="button"
          className={styles.notification}
        >
          ♧
        </button>

        {/* Logout button */}
        <button
          type="button"
          className={styles.logoutButton}
          onClick={handleLogout}
        >
          Logout
        </button>

        {/* Actual logged-in user profile */}
        <div className={styles.profile}>

          {/* User ke naam ke first two letters */}
          <div className={styles.avatar}>
            {user?.name?.slice(0, 2).toUpperCase() || "AD"}
          </div>

          <div>
            {/* Actual user name */}
            <h4>{user?.name || "Admin User"}</h4>

            {/* Actual user role */}
            <p>{user?.role || "User"}</p>
          </div>

        </div>

      </div>

    </header>
  );
}

export default Navbar;
