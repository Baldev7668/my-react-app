// Card ki CSS Module import kar rahe hain
import styles from "./StatCard.module.css";

// StatCard component ko props milenge
function StatCard({ title, value, icon, change, color }) {
  return (
    // Card ka main container
    <div className={styles.card}>

      {/* Card ke top par title aur icon */}
      <div className={styles.cardTop}>
        <p className={styles.title}>{title}</p>

        {/* Icon ke background mein color class lagayenge */}
        <div className={`${styles.icon} ${styles[color]}`}>
          {icon}
        </div>
      </div>

      {/* Card ki main value */}
      <h2 className={styles.value}>{value}</h2>

      {/* Value ke neeche growth ya status */}
      <p className={styles.change}>{change}</p>

    </div>
  );
}

// Component export kar rahe hain
export default StatCard;