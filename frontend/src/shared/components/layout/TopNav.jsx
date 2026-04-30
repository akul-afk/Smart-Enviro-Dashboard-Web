import styles from './TopNav.module.css';

export default function TopNav() {
  return (
    <header className={styles.header}>
      <div className={styles.searchContainer}>
        <span className={styles.searchIcon}>[SRCH]</span>
        <input 
          type="text" 
          placeholder="QUERY DATABASE..." 
          className={styles.searchInput}
          aria-label="Search"
        />
      </div>
      
      <div className={styles.actions}>
        <button className={styles.actionButton}>
          <span className={styles.icon}>[ALRT]</span>
          <span className={styles.badge}>03</span>
        </button>
        <button className={styles.actionButton}>
          <span className={styles.icon}>[CFG]</span>
        </button>
        <button className="btn-primary">
          SYSTEM READY
        </button>
      </div>
    </header>
  );
}
