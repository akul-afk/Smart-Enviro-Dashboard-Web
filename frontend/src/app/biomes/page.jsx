'use client';

import { useState, useEffect } from 'react';
import styles from './biomes.module.css';
import { Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import { BiomeCard } from '@/features/biomes/BiomeCard';

export default function KnowledgeBiomes() {
  const [biomes, setBiomes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [progressData, setProgressData] = useState({});

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/biomes')
      .then(res => res.json())
      .then(data => {
        setBiomes(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching biomes:", err);
        setLoading(false);
      });

    const user = JSON.parse(localStorage.getItem('veridian_user') || '{}');
    if (user.id) {
      fetch(`http://127.0.0.1:8000/api/user/${user.id}/biome_progress`)
        .then(res => res.json())
        .then(data => setProgressData(data))
        .catch(err => console.error("Error fetching progress:", err));
    }
  }, []);

  return (
    <div className="page-container">
      
      <header className={styles.header}>
        <div className={styles.networkTag}>
          <Globe size={14} className="eco-flicker" />
          <span>ECOLOGY NETWORK</span>
        </div>
        <h1 className={styles.title}>Knowledge Biomes</h1>
        <p className={styles.subtitle}>High-fidelity interactive modules for environmental science and ecology.</p>
      </header>

      <motion.div 
        className={styles.grid}
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
          }
        }}
      >
        {biomes.map((biome) => (
          <motion.div 
            key={biome.id}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 }
            }}
          >
            <BiomeCard 
              biome={biome} 
              progress={progressData[biome.slug]} 
            />
          </motion.div>
        ))}
      </motion.div>

      {loading && (
        <div className={styles.loaderContainer}>
          <div className="label-md eco-pulse">FETCHING ENVIRONMENTAL INSIGHTS...</div>
        </div>
      )}
      
      {!loading && biomes.length === 0 && (
        <div className={styles.loaderContainer}>
          <p className="label-md">NO MODULES FOUND IN SYSTEM</p>
        </div>
      )}
    </div>
  );
}

