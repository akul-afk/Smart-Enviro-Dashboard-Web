'use client';

import React from 'react';
import { motion } from 'framer-motion';

const FLOATERS = [
  { id: 'leaf',  src: '/icons/leaf.png',  size: 80,  initialX: '15%', initialY: '20%', duration: 15, delay: 0, color: '#4BE277' },
  { id: 'earth', src: '/icons/earth.png', size: 100, initialX: '80%', initialY: '25%', duration: 20, delay: 2, color: '#4CD7F6' },
  { id: 'rect1', type: 'rect', color: 'var(--primary)', size: 40, initialX: '10%', initialY: '60%', duration: 12, delay: 1 },
  { id: 'rect2', type: 'rect', color: 'var(--secondary)', size: 30, initialX: '85%', initialY: '40%', duration: 18, delay: 3 },
  { id: 'tri1',  type: 'tri',  color: '#FFB5AB', size: 50, initialX: '50%', initialY: '80%', duration: 14, delay: 5 },
  { id: 'wind',  src: '/icons/wind.png',  size: 90,  initialX: '20%', initialY: '70%', duration: 18, delay: 4, color: '#A855F7' },
  { id: 'solar', src: '/icons/solar.png', size: 90,  initialX: '75%', initialY: '75%', duration: 22, delay: 1, color: '#FFD700' },
  { id: 'water', src: '/icons/water.png', size: 85,  initialX: '45%', initialY: '15%', duration: 17, delay: 3, color: '#3B82F6' },
];

/**
 * Ambient floating elements that drift randomly across the screen.
 * Mouse interactivity has been removed for a calmer aesthetic.
 */
export function InteractiveFloaters() {
  return (
    <div 
      style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        width: '100%', 
        height: '100%', 
        pointerEvents: 'none',
        zIndex: 5,
        overflow: 'hidden'
      }}
    >
      {FLOATERS.map((floater) => (
        <FloaterItem key={floater.id} floater={floater} />
      ))}
    </div>
  );
}

function FloaterItem({ floater }) {
  const shadowColor = floater.color || 'var(--primary)';
  
  return (
    <motion.div
      style={{
        position: 'absolute',
        top: floater.initialY,
        left: floater.initialX,
        width: floater.size,
        height: floater.size,
        opacity: 0.35,
        pointerEvents: 'auto',
      }}
      animate={{
        x: [0, 40, -30, 20, 0],
        y: [0, -40, 25, -20, 0],
        rotate: [0, 25, -20, 15, 0],
      }}
      whileHover={{ 
        scale: 1.25, 
        opacity: 1,
        zIndex: 50,
        transition: { type: 'spring', stiffness: 400, damping: 10 }
      }}
      transition={{
        duration: floater.duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay: floater.delay,
      }}
    >
      {floater.src ? (
        <motion.img 
          src={floater.src} 
          alt={floater.id} 
          style={{ 
            width: '100%', 
            height: '100%', 
            objectFit: 'contain',
            filter: `drop-shadow(0 0 10px ${shadowColor})`
          }} 
          whileHover={{
            filter: `drop-shadow(0 0 25px ${shadowColor}) brightness(1.2)`,
          }}
        />
      ) : (
        <motion.div 
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: floater.color,
            border: '3px solid #000',
            boxShadow: `4px 4px 0px #000`,
            clipPath: floater.type === 'tri' ? 'polygon(50% 0%, 0% 100%, 100% 100%)' : 'none'
          }}
          whileHover={{
            boxShadow: `8px 8px 0px #000`,
            backgroundColor: '#fff',
            borderColor: shadowColor,
          }}
        />
      )}
    </motion.div>
  );
}
