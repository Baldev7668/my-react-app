
import styles from "./Sidebar.module.css";

// React Router ka NavLink import
import { NavLink } from "react-router-dom";

function Sidebar() {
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

      {/* Sidebar bottom admin information */}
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

export default Sidebar;
