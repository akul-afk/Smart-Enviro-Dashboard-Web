import React from 'react';
import styles from './TacticalIcon.module.css';

export const TacticalIcon = ({ icon: IconComponent, name, category, size = 32, naked = false }) => {
  const content = (
    <div className={styles.iconWrapper}>
      <IconComponent 
        className={styles.icon} 
        size={size} 
        strokeWidth={3} 
      />
    </div>
  );

  if (naked) return content;

  return (
    <div className={styles.container}>
      {category && (
        <div className={styles.categoryBadge}>
          <span className={styles.categoryText}>{category}</span>
        </div>
      )}
      
      {content}
      
      {name && <p className={styles.name}>{name}</p>}
    </div>
  );
};
