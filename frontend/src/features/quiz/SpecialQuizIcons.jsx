import React from 'react';

export function TechSeedling({ size = 40, className = "" }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="square" 
      strokeLinejoin="miter" 
      className={className}
    >
      {/* Stem with tech nodes */}
      <path d="M12 22V12" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      
      {/* Left Leaf - Circuit style */}
      <path d="M12 12C12 12 7 13 5 8C5 8 4 4 10 4C10 4 12 4 12 8" />
      <path d="M7 6L9 8" />
      
      {/* Right Leaf - Circuit style */}
      <path d="M12 15C12 15 17 16 19 11C19 11 20 7 14 7C14 7 12 7 12 11" />
      <path d="M17 9L15 11" />
    </svg>
  );
}

export function DataSphere({ size = 40, className = "" }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      className={className}
    >
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3" fill="currentColor" fillOpacity="0.2" />
      
      {/* Grid Lines */}
      <path d="M12 3V21" strokeOpacity="0.5" />
      <path d="M3 12H21" strokeOpacity="0.5" />
      
      {/* Orbital Ring */}
      <ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(-30 12 12)" />
      
      {/* Tech Points */}
      <rect x="11" y="2" width="2" height="2" fill="currentColor" />
      <rect x="11" y="20" width="2" height="2" fill="currentColor" />
      <rect x="2" y="11" width="2" height="2" fill="currentColor" />
      <rect x="20" y="11" width="2" height="2" fill="currentColor" />
    </svg>
  );
}

export function CyberStrike({ size = 40, className = "" }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      className={className}
    >
      {/* Hexagonal Frame */}
      <path d="M12 2L20 7V17L12 22L4 17V7L12 2Z" strokeOpacity="0.4" />
      
      {/* Lightning Bolt (Aggressive) */}
      <path 
        d="M13 3L6 13H11L9 21L18 9H12L14 3Z" 
        fill="currentColor" 
        stroke="none"
      />
      
      {/* Crosshair corners */}
      <path d="M12 5V2" />
      <path d="M12 19V22" />
      <path d="M5 12H2" />
      <path d="M19 12H22" />
    </svg>
  );
}
