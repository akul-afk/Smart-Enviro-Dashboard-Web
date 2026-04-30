'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Globe } from 'lucide-react';
import styles from './start.module.css';
import { PlanetIcon } from '@/shared/components/ui/EnvironmentalGraphics';
import { InteractiveFloaters } from '@/shared/components/ui/InteractiveFloaters';

export default function StartPage() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 500, damping: 50 });
  const springY = useSpring(mouseY, { stiffness: 500, damping: 50 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className={styles.container}>
      <motion.div 
        className={styles.spotlight}
        style={{
          left: springX,
          top: springY,
        }}
      />
      <motion.div 
        className={styles.cursorDot}
        style={{
          left: springX,
          top: springY,
        }}
      />
      <div className={styles.gridOverlay}></div>
      <div className={styles.noise}></div>
      <div className={styles.glow}></div>
      <InteractiveFloaters />
      
      <div className={styles.hero}>
        <div className={styles.topDecoration}>
          <div className={styles.divider}></div>
        </div>
        
        <motion.h1 
          className={styles.title}
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.12 } }
          }}
        >
          <PlanetIcon size={400} className={styles.bgPlanet} />
          <motion.span 
            variants={{
              hidden: { opacity: 0, y: 40, skewY: 7 },
              visible: { opacity: 1, y: 0, skewY: 0 }
            }}
            transition={{ type: "spring", stiffness: 100, damping: 12 }}
          >
            SMART <span className={styles.accent}>ENVIRO</span>
          </motion.span>
          <motion.span 
            variants={{
              hidden: { opacity: 0, y: 40, skewY: 7 },
              visible: { opacity: 1, y: 0, skewY: 0 }
            }}
            transition={{ type: "spring", stiffness: 100, damping: 12 }}
          >
            DASHBOARD
          </motion.span>
        </motion.h1>
        
        <motion.p 
          className={styles.subtext}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          Discover the wonders of our planet. Explore interactive climate 
          systems and learn how to build a sustainable future through 
          play and real-world data.
        </motion.p>
        
        <div className={styles.actions}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
          >
            <Link href="/login" className={styles.primaryBtn}>
              <motion.span 
                className={styles.btnContent}
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300, damping: 10 }}
              >
                GET STARTED
                <ArrowRight size={22} className={styles.btnArrow} />
              </motion.span>
              <div className={styles.btnGlow}></div>
            </Link>
          </motion.div>
        </div>
        
        <div className={styles.bottomDecoration}>
          <div className={styles.cornerBrackets}>
            <div className={styles.cornerTL}></div>
            <div className={styles.cornerBR}></div>
          </div>
        </div>
      </div>
      
      <div className={styles.statusIndicator}>
        <div className={styles.statusDot}></div>
      </div>

    </div>
  );
}
