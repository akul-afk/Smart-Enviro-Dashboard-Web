'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import styles from './EducationalCard.module.css';

export function EducationalCard({
  title,
  description,
  icon,
  themeColor = "var(--primary)",
  progress = 0,
  lessons = 0,
  duration = "4 WEEKS",
  onStart,
  slug = "",
  variant = "",
  label = ""
}) {
  const [mousePosition, setMousePosition] = React.useState({ x: 50, y: 50 });
  const cardRef = React.useRef(null);

  const getIconClass = () => {
    // If variant is explicitly provided, use it
    if (variant) return styles[variant] || "";
    
    // Fallback to slug-based detection if variant is missing
    if (!slug) return "";
    if (slug.includes('blue')) return styles.waves;
    if (slug.includes('green')) return styles.tree;
    if (slug.includes('white') || slug.includes('peak')) return styles.zap;
    if (slug.includes('urban') || slug.includes('grid')) return styles.refresh;
    if (slug.includes('circular') || slug.includes('economy')) return styles.shield;
    return "";
  };

  React.useEffect(() => {
    const handleMouseMove = (e) => {
      if (cardRef.current) {
        const rect = cardRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setMousePosition({ x, y });
      }
    };

    const card = cardRef.current;
    if (card) {
      card.addEventListener("mousemove", handleMouseMove);
    }

    return () => {
      if (card) {
        card.removeEventListener("mousemove", handleMouseMove);
      }
    };
  }, []);

  return (
    <motion.div
      ref={cardRef}
      className={styles.card}
      style={{ 
        '--accent': themeColor,
        '--mouse-x': `${mousePosition.x}%`,
        '--mouse-y': `${mousePosition.y}%`
      }}
    >
      <div className={styles.scanline} />
      
      {/* Background Effect */}
      <div className={styles.bgEffect} />

      {/* Header */}
      <div className={styles.header}>
        <div className={styles.iconBox}>
          <div className={cn(styles.iconWrapper, getIconClass())}>
            {icon}
          </div>
        </div>
        <div className={styles.durationTag}>
          {label && <span className={styles.categoryLabel}>{label}</span>}
          {duration}
        </div>
      </div>

      {/* Content */}
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>

      {/* Progress */}
      <div className={styles.progressSection}>
        <div className={styles.progressLabels}>
          <span>PROGRESS</span>
          <span>{progress}%</span>
        </div>
        <div className={styles.progressTrack}>
          <motion.div 
            className={styles.progressFill}
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <div className={styles.lessonCount}>
          {lessons} LESSONS
        </div>
        <button 
          className={styles.startBtn}
          onClick={onStart}
        >
          START
        </button>
      </div>

      {/* Corner Brackets */}
      <div className={cn(styles.bracket, styles.tl)} />
      <div className={cn(styles.bracket, styles.tr)} />
      <div className={cn(styles.bracket, styles.bl)} />
      <div className={cn(styles.bracket, styles.br)} />
    </motion.div>
  );
}
