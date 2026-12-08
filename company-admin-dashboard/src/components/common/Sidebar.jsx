
import styles from "./Sidebar.module.css";

// React Router ka NavLink import
import { NavLink } from "react-router-dom";

// Authentication Context import
import { useAuth } from "../../context/AuthContext";

function Sidebar() {

  // AuthContext se logged-in user ki details
  const { user } = useAuth();

  return (
    <aside className={styles.sidebar}>

      {/* Company ka logo aur naam */}
      <div className={styles.brand}>
        <div className={styles.logo}>A</div>
        <h2>AdminPanel</h2>
      </div>

      {/* Navigation menu */}
      <nav className={styles.navigation}>

        <p className={styles.menuTitle}>MAIN MENU</p>

        {/* Dashboard menu link */}
        <NavLink
          to="/dashboard"
          end
          className={({ isActive }) =>
            isActive
              ? `${styles.menuItem} ${styles.active}`
              : styles.menuItem
          }
        >
          <span>▦</span>
          <span>Dashboard</span>
        </NavLink>

        {/* Users menu link */}
        <NavLink
          to="/users"
          className={({ isActive }) =>
            isActive
              ? `${styles.menuItem} ${styles.active}`
              : styles.menuItem
          }
        >
          <span>♙</span>
          <span>Users</span>
        </NavLink>

        {/* Documents menu link */}
        <NavLink
          to="/documents"
          className={({ isActive }) =>
            isActive
              ? `${styles.menuItem} ${styles.active}`
              : styles.menuItem
          }
        >
          <span>▤</span>
          <span>Documents</span>
        </NavLink>

        {/* Settings menu link */}
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            isActive
              ? `${styles.menuItem} ${styles.active}`
              : styles.menuItem
          }
        >
          <span>⚙</span>
          <span>Settings</span>
        </NavLink>

      </nav>

      {/* Sidebar bottom user information */}
      <div className={styles.sidebarFooter}>

        {/* User ke naam ke first two letters */}
        <div className={styles.avatar}>
          {user?.name?.slice(0, 2).toUpperCase() || "AD"}
        </div>

        <div>
          {/* Actual logged-in user name */}
          <h4>{user?.name || "Admin User"}</h4>

          {/* Actual user role */}
          <p>{user?.role || "User"}</p>
        </div>

      </div>

    </aside>
  );
}

export default Sidebar;
