
import styles from "./Sidebar.module.css";

// React Router ka NavLink import
import { NavLink } from "react-router-dom";

// Authentication Context import
import { useAuth } from "../../context/AuthContext";


import {
  PERMISSIONS,
  hasPermission,
} from "../../constants/permissions";

function Sidebar() {

  // AuthContext se logged-in user ki details
  const { user } = useAuth();

  // Sidebar ke saare menu items aur unki required permissions
const menuItems = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: "▦",
    permission: PERMISSIONS.DASHBOARD_VIEW,
  },
  {
    label: "Users",
    path: "/users",
    icon: "♙",
    permission: PERMISSIONS.USERS_VIEW,
  },
  {
    label: "Documents",
    path: "/documents",
    icon: "▤",
    permission: PERMISSIONS.DOCUMENTS_VIEW,
  },
  {
    label: "Settings",
    path: "/settings",
    icon: "⚙",
    permission: PERMISSIONS.SETTINGS_VIEW,
  },
];

// Sirf wahi menu items rakho jinki permission user ke paas hai
const visibleMenuItems = menuItems.filter((item) =>
  hasPermission(user, item.permission)
);

  return (
    <aside className={styles.sidebar}>

      {/* Company ka logo aur naam */}
      <div className={styles.brand}>
        <div className={styles.logo}>A</div>
        <h2>AdminPanel</h2>
      </div>

    {visibleMenuItems.map((item) => (
  <NavLink
    key={item.path}
    to={item.path}
    end={item.path === "/dashboard"}
    className={({ isActive }) =>
      isActive
        ? `${styles.menuItem} ${styles.active}`
        : styles.menuItem
    }
  >
    <span>{item.icon}</span>
    <span>{item.label}</span>
  </NavLink>
))}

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
