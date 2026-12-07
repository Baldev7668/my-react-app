// Navbar ki CSS Module import kar rahe hain
import styles from "./Navbar.module.css";

import { useNavigate } from "react-router-dom";

// Navbar component
function Navbar() {

  // Page navigation ke liye
const navigate = useNavigate();

// Logout function
const handleLogout = () => {
  // Browser se saved authentication token remove karo
  localStorage.removeItem("token");

  // Login page par redirect karo
  navigate("/login", { replace: true });
};

  return (
    // Navbar ka main container
    <header className={styles.navbar}>

      {/* Left side par page ka title */}
      <div>
        <h2>Dashboard</h2>
        <p>Welcome back, Admin!</p>
      </div>

      {/* Right side par notification aur profile */}
      <div className={styles.rightSection}>

        {/* Notification icon */}
        <button className={styles.notification}>
          ♧
        </button>

<button
  className={styles.logoutButton}
  onClick={handleLogout}
>
  Logout
</button>

        {/* Admin profile */}
        <div className={styles.profile}>
          <div className={styles.avatar}>AD</div>

          <div>
            <h4>Admin User</h4>
            <p>Administrator</p>
          </div>
        </div>

      </div>

    </header>
  );
}

// Navbar export
export default Navbar;