// Reusable StatCard component import kar rahe hain
import StatCard from "../components/StatCard";

// Dashboard page ki CSS import kar rahe hain
import styles from "./Dashboard.module.css";

// Dashboard ke liye dummy statistics
const dashboardStats = [
  {
    id: 1,
    title: "Total Users",
    value: "1,250",
    icon: "♙",
    change: "+12% this month",
    color: "blue",
  },
  {
    id: 2,
    title: "Active Users",
    value: "980",
    icon: "✓",
    change: "+8% this month",
    color: "green",
  },
  {
    id: 3,
    title: "Total Documents",
    value: "3,450",
    icon: "▤",
    change: "+18% this month",
    color: "purple",
  },
  {
    id: 4,
    title: "Pending Documents",
    value: "125",
    icon: "◷",
    change: "Needs attention",
    color: "orange",
  },
];

// Recent Activity ka dummy data
const recentActivities = [
  {
    id: 1,
    name: "Rahul Sharma",
    action: "Created a new account",
    date: "03 Dec 2026",
    status: "Completed",
  },
  {
    id: 2,
    name: "Priya Verma",
    action: "Uploaded a document",
    date: "03 Dec 2026",
    status: "Pending",
  },
  {
    id: 3,
    name: "Amit Kumar",
    action: "Updated profile",
    date: "02 Dec 2026",
    status: "Completed",
  },
  {
    id: 4,
    name: "Neha Singh",
    action: "Submitted a document",
    date: "02 Dec 2026",
    status: "Pending",
  },
];

// Main Dashboard component
function Dashboard() {
  return (
    // Dashboard ka main container
    <div className={styles.dashboard}>

      {/* Welcome section */}
      <div className={styles.welcomeSection}>
        <div>
          <h1>Dashboard Overview</h1>
          <p>Here is what's happening with your business today.</p>
        </div>

        {/* Aaj ki date dikhane ke liye */}
        <span className={styles.date}>03 December 2026</span>
      </div>

      {/* Statistics cards ka section */}
      <div className={styles.statsGrid}>

        {/* Array ke har item ke liye ek StatCard render hoga */}
        {dashboardStats.map((stat) => (
          <StatCard
            key={stat.id}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            change={stat.change}
            color={stat.color}
          />
        ))}

      </div>

      {/* Recent Activity section */}
      <div className={styles.activitySection}>

        {/* Section ka heading */}
        <div className={styles.sectionHeader}>
          <h2>Recent Activity</h2>
          <button className={styles.viewButton}>View All</button>
        </div>

        {/* Activity table ko responsive wrapper mein rakha hai */}
        <div className={styles.tableWrapper}>
          <table className={styles.activityTable}>

            {/* Table ke column headings */}
            <thead>
              <tr>
                <th>User</th>
                <th>Activity</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            {/* Dummy activity data ki rows */}
            <tbody>
              {recentActivities.map((activity) => (
                <tr key={activity.id}>
                  <td>{activity.name}</td>
                  <td>{activity.action}</td>
                  <td>{activity.date}</td>

                  {/* Status ke hisaab se CSS class */}
                  <td>
                    <span
                      className={
                        activity.status === "Completed"
                          ? styles.completed
                          : styles.pending
                      }
                    >
                      {activity.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>

    </div>
  );
}

// Dashboard component export kar rahe hain
export default Dashboard;