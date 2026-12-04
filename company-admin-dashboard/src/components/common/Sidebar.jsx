
// Sidebar ki CSS Module import kar rahe hain
import styles from "./Sidebar.module.css";

// React Router ka NavLink import kar rahe hain
import { NavLink } from "react-router-dom";

// Sidebar component define kar rahe hain
function Sidebar() {
  return (
    // Sidebar ka main container
    <aside className={styles.sidebar}>

      {/* Company ka logo aur naam */}
      <div className={styles.brand}>
        <div className={styles.logo}>A</div>
        <h2>AdminPanel</h2>
      </div>

      {/* Navigation menu ka section */}
      <nav className={styles.navigation}>

        {/* Menu section ka heading */}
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
          to="/dashboard/users"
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
          to="/dashboard/documents"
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
          to="/dashboard/settings"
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

      {/* Sidebar ke bottom mein admin information */}
      <div className={styles.sidebarFooter}>
        <div className={styles.avatar}>AD</div>

        <div>
          <h4>Admin User</h4>
          <p>Administrator</p>
        </div>
      </div>

    </aside>
  );
}

// Component ko doosri files mein use karne ke liye export
export default Sidebar;
