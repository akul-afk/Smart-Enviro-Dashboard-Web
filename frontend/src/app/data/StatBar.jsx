'use client';

import styles from './StatBar.module.css';

export default function StatBar({ stats, factor }) {
  if (!stats) return null;

  return (
    <div className={styles.statsBar}>
      <div className={styles.pillContainer}>
        <div className={styles.statPill}>
          <span className={styles.label}>COUNTRIES TRACKED</span>
          <span className={styles.value} style={{ color: factor.color }}>{stats.count}</span>
        </div>
        <div className={styles.statPill}>
          <span className={styles.label}>GLOBAL AVERAGE</span>
          <span className={styles.value} style={{ color: factor.color }}>{stats.avg} {factor.unit}</span>
        </div>
        <div className={styles.statPill}>
          <span className={styles.label}>HIGHEST VALUE</span>
          <span className={styles.value} style={{ color: factor.color }}>{stats.max_val}</span>
        </div>
        <div className={styles.statPill}>
          <span className={styles.label}>LOWEST VALUE</span>
          <span className={styles.value} style={{ color: factor.color }}>{stats.min_val}</span>
        </div>
      </div>
    </div>
  );
}
