// Outlet nested route ka current page render karta hai
import { Outlet } from "react-router-dom";

// Sidebar import kar rahe hain
import Sidebar from "../components/common/Sidebar";

// Navbar import kar rahe hain
import Navbar from "../components/common/Navbar";

// Layout ki CSS import kar rahe hain
import styles from "./DashboardLayout.module.css";

function DashboardLayout() {
  return (
    <div className={styles.layout}>
      {/* Left side mein Sidebar rahega */}
      <Sidebar />

      <div className={styles.mainArea}>
        {/* Top mein Navbar rahega */}
        <Navbar />

        <main className={styles.content}>
          {/* URL ke according Dashboard, Users ya Documents page yahan dikhega */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;