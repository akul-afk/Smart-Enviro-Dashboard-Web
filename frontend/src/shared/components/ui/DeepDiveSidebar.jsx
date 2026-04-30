'use client';

import { X, Book, ChartBar, Globe, Lightbulb, Star } from 'lucide-react';
import styles from './DeepDiveSidebar.module.css';

export default function DeepDiveSidebar({ isOpen, onClose, info, accentColor }) {
  if (!info) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`${styles.backdrop} ${isOpen ? styles.backdropOpen : ''}`} 
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <aside 
        className={`${styles.sidebar} ${isOpen ? styles.sidebarOpen : ''}`}
        style={{ '--accent': accentColor }}
      >
        <header className={styles.header}>
          <div className={styles.headerTitle}>
            <Book size={20} className={styles.icon} />
            <h2>Deep Dive</h2>
          </div>
          <button className={styles.closeBtn} onClick={onClose}>
            <X size={24} />
          </button>
        </header>

        <div className={styles.content}>
          <h1 className={styles.mainTitle} style={{ color: accentColor }}>
            {info.title}
          </h1>
          <p className={styles.subtitle}>{info.subtitle}</p>

          <div className={styles.divider} />

          <section className={styles.section}>
            <h3>
              <ChartBar size={16} /> What This Data Represents
            </h3>
            <p>{info.what}</p>
          </section>

          <section className={styles.section}>
            <h3>
              <Book size={16} /> Key Factors
            </h3>
            <p dangerouslySetInnerHTML={{ __html: info.factors }} />
          </section>

          <section className={styles.section}>
            <h3>
              <Globe size={16} /> Environmental Impact
            </h3>
            <p>{info.impact}</p>
          </section>

          <section className={styles.section}>
            <h3>
              <Lightbulb size={16} /> Solutions & Best Practices
            </h3>
            <p dangerouslySetInnerHTML={{ __html: info.solutions }} />
          </section>

          <section className={`${styles.section} ${styles.factSection}`}>
            <h3>
              <Star size={16} /> Did You Know?
            </h3>
            <p dangerouslySetInnerHTML={{ __html: info.didYouKnow }} />
          </section>
        </div>
      </aside>
    </>
  );
}
