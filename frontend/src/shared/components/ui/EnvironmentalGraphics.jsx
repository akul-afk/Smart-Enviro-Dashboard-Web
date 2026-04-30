'use client';

import React from 'react';
import { motion } from 'framer-motion';

export function PlanetIcon({ size = 200, className = "" }) {
  return (
    <motion.svg
      initial={{ rotate: -8, opacity: 0 }}
      animate={{ rotate: 0, opacity: 1 }}
      transition={{ duration: 2, type: "spring" }}
      width={size}
      height={size}
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="planet-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
      </defs>
      <circle cx="110" cy="110" r="56" fill="url(#planet-grad)" opacity="0.95" />
      <circle cx="94" cy="98" r="10" fill="white" opacity="0.45" />
      <circle cx="132" cy="126" r="8" fill="white" opacity="0.35" />
      <motion.ellipse
        cx="110" cy="110" rx="100" ry="34" stroke="white" strokeOpacity="0.4" fill="none"
        animate={{ strokeDashoffset: [200, 0] }} 
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }} 
        strokeDasharray="200 200"
      />
      <motion.circle 
        cx="210" 
        cy="110" 
        r="4" 
        fill="white" 
        animate={{ opacity: [0.2, 1, 0.2] }} 
        transition={{ duration: 2.2, repeat: Infinity }} 
      />
    </motion.svg>
  );
}

export function EcoLeaf({ size = 24, className = "" }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8a8 8 0 0 1-8 8Z" />
      <path d="M11 20c-4.5 0-6.5-1.5-9-5 4-.5 5-1 7-3.5" />
      <path d="M11 20v-5" />
    </svg>
  );
}
