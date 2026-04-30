'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Clock, 
  ChevronRight, 
  BookOpen, 
  BarChart, 
  Zap,
  Globe
} from 'lucide-react';
import styles from './biome-detail.module.css';
import { NeuBrutalButton } from '@/shared/components/ui/NeuBrutalButton';
import { getBiomeMetadata } from '@/features/biomes/biome-registry';

export default function BiomeDetail() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug;
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      const user = JSON.parse(localStorage.getItem('veridian_user') || '{}');
      const url = user.id 
        ? `http://127.0.0.1:8000/api/biomes/${slug}/lessons?user_id=${user.id}`
        : `http://127.0.0.1:8000/api/biomes/${slug}/lessons`;

      fetch(url)
        .then(res => res.json())
        .then(data => {
          setLessons(data);
          setLoading(false);
        })
        .catch(err => {
          console.error("Error fetching lessons:", err);
          setLoading(false);
        });
    }
  }, [slug]);

  const completedCount = lessons.filter(l => l.is_completed).length;
  const completionPercentage = lessons.length > 0 ? Math.round((completedCount / lessons.length) * 100) : 0;

  const getDifficultyColor = (difficulty) => {
    const d = difficulty?.toLowerCase();
    if (d === 'beginner') return 'var(--theme-color, var(--primary))';
    if (d === 'intermediate') return 'var(--secondary)';
    if (d === 'advanced') return 'var(--error)';
    return 'var(--outline)';
  };

  const biomeMeta = getBiomeMetadata(slug);
  const themeColor = biomeMeta.color || 'var(--primary)';

  return (
    <div className="page-container" style={{ '--theme-color': themeColor }}>
      <header className={styles.header}>
        <div className={styles.breadcrumb}>
          <Link href="/biomes" className={styles.backLink}>
            <ArrowLeft size={16} />
            <span>ALL BIOMES</span>
          </Link>
          <span className={styles.separator}>/</span>
          <span className={styles.currentPath}>{slug?.toUpperCase().replace(/-/g, ' ')}</span>
        </div>
        
        <div className={styles.titleSection}>
          <h1 className={styles.title}>
            <span className={styles.titleAccent}>LEARNING</span> LESSONS
          </h1>
          <p className={styles.subtitle}>
            Select an interactive module to begin your deep-dive into {slug?.replace(/-/g, ' ')}.
          </p>
        </div>

        <div className={styles.statsRow}>
          <div className={styles.statBox}>
            <span className={styles.statLabel}>MODULES AVAILABLE</span>
            <span className={styles.statValue}>{lessons.length}</span>
          </div>
          <div className={styles.statBox}>
            <span className={styles.statLabel}>COMPLETION STATUS</span>
            <span className={styles.statValue}>{completionPercentage}%</span>
          </div>
        </div>
      </header>

      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div 
            key="loading"
            className={styles.loaderContainer}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className={styles.spinner}></div>
            <div className="label-md eco-pulse">SYNCHRONIZING LEARNING PACKETS...</div>
          </motion.div>
        ) : (
          <motion.div 
            key="content"
            className={styles.lessonGrid}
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
            {lessons.map((lesson, idx) => (
              <motion.div 
                key={lesson.id} 
                className={`${styles.lessonCard} ${lesson.is_completed ? styles.completedCard : ''}`}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                whileTap={{ scale: 0.99 }}
              >
                <div className={styles.cardHeader}>
                  <div 
                    className={styles.difficultyTag}
                    style={{ borderColor: getDifficultyColor(lesson.difficulty), color: getDifficultyColor(lesson.difficulty) }}
                  >
                    {lesson.difficulty?.toUpperCase()}
                  </div>
                  <div className={styles.timeTag}>
                    <Clock size={14} />
                    <span>{lesson.estimated_minutes} MIN</span>
                  </div>
                </div>

                <div className={styles.cardBody}>
                  <h3 className={styles.lessonTitle}>{lesson.title}</h3>
                  <div className={styles.objectivesList}>
                    {lesson.learning_objectives?.slice(0, 2).map((obj, i) => (
                      <div key={i} className={styles.objectiveItem}>
                        <div className={styles.objDot}></div>
                        <span>{obj}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={styles.cardFooter}>
                  <NeuBrutalButton 
                    color="var(--theme-color)" 
                    className={styles.startBtn}
                    onClick={() => router.push(`/biomes/${slug}/${lesson.lesson_slug}`)}
                  >
                    {lesson.is_completed ? 'REVIEW LESSON' : 'START LESSON'} <ChevronRight size={18} />
                  </NeuBrutalButton>
                  
                  <div className={styles.indexTag}>#{(idx + 1).toString().padStart(2, '0')}</div>
                </div>

                {/* Decoration lines */}
                <div className={styles.cardDecoTL}></div>
                <div className={styles.cardDecoBR}></div>
              </motion.div>
            ))}

            {lessons.length === 0 && (
              <div className={styles.emptyState}>
                <Globe size={48} className={styles.emptyIcon} />
                <h3>NO MODULES FOUND</h3>
                <p>The system could not locate any active learning modules for this biome.</p>
                <NeuBrutalButton color="var(--secondary)" onClick={() => router.push('/biomes')}>
                  RETURN TO BASE
                </NeuBrutalButton>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
