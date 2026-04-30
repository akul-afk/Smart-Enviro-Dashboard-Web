'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './NeuBrutalButton.module.css';

export function NeuBrutalButton({ children, onClick, className = "", color = "var(--primary)", disabled = false }) {
  return (
    <motion.button
      className={`${styles.button} ${className}`}
      onClick={onClick}
      disabled={disabled}
      whileTap={{ scale: 0.98 }}
      style={{ '--btn-color': color }}
    >
      {children}
    </motion.button>
  );
}
