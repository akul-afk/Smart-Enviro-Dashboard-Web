'use client';
// VERSION 1000000

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { 
  ChevronLeft, 
  BookOpen, 
  Clock, 
  Target, 
  CheckCircle2, 
  XCircle,
  ArrowRight,
  Award,
  Zap,
  Info,
  Globe,
  AlertCircle,
  BarChart
} from 'lucide-react';
import styles from './lesson-scene.module.css';
import { NeuBrutalButton } from '@/shared/components/ui/NeuBrutalButton';
import { getBiomeMetadata } from '@/features/biomes/biome-registry';
import { motion, AnimatePresence } from 'framer-motion';

// Dynamic terminology system implemented. Definitions are fetched from the database per lesson.

export default function LessonScene() {
  const params = useParams();
  const router = useRouter();
  const { slug, lesson_slug } = params;
  
  const biomeMeta = getBiomeMetadata(slug);
  const themeColor = biomeMeta.color || 'var(--primary)';

  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [xpAwarded, setXpAwarded] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  // Auto-scroll to top when section changes
  useEffect(() => {
    if (typeof window !== 'undefined' && window.scrollY > 200) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentStep]);

  useEffect(() => {
    console.log('LessonScene mounted. Params:', params);
    async function fetchLesson() {
      if (!lesson_slug) {
        console.error('No lesson_slug found in params');
        setError('No lesson slug provided');
        setLoading(false);
        return;
      }
      
      try {
        console.log(`Fetching lesson: http://127.0.0.1:8000/api/lessons/${lesson_slug}`);
        const response = await fetch(`http://127.0.0.1:8000/api/lessons/${lesson_slug}`);
        if (!response.ok) {
          console.error('Fetch failed with status:', response.status);
          throw new Error(`Lesson not found (Status: ${response.status})`);
        }
        const data = await response.json();
        console.log('Lesson data received:', data);
        setLesson(data);
      } catch (err) {
        console.error('Lesson fetch error:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchLesson();
  }, [lesson_slug]);

  const handleOptionSelect = (idx) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    setShowExplanation(true);
    
    if (idx === lesson.quiz[0].correct_index) {
      awardXp();
    }
  };

  const awardXp = async () => {
    if (xpAwarded) return;
    
    // Correcting key to 'veridian_user' to match UserContext
    const savedUser = localStorage.getItem('veridian_user');
    if (!savedUser) return;
    
    const user = JSON.parse(savedUser);
    if (!user || !user.id) return;

    try {
      const response = await fetch(`http://127.0.0.1:8000/api/user/award_xp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: user.id,
          action_type: 'lesson_completion',
          xp_earned: lesson.xp_reward || 50,
          difficulty: lesson.difficulty,
          source_ref_id: lesson.lesson_slug
        })
      });
      
      if (response.ok) {
        setXpAwarded(true);
      }
    } catch (err) {
      console.error('Failed to award XP:', err);
    }
  };

  if (loading) {
    return (
      <div className={styles.loaderContainer}>
        <div className={styles.spinner}></div>
        <p className="label-md">LOADING CONTENT...</p>
      </div>
    );
  }

  if (error || !lesson) {
    return (
      <div className={styles.loaderContainer}>
        <XCircle size={48} color="var(--error)" />
        <p className="label-md">ERROR: {error || 'LESSON NOT FOUND'}</p>
        <NeuBrutalButton onClick={() => router.back()} color="var(--secondary)">
          RETURN TO BIOME
        </NeuBrutalButton>
      </div>
    );
  }

  const content = lesson.content_json;
  const sections = content.sections || [];
  const totalSteps = sections.length + (lesson.quiz?.length > 0 ? 1 : 0);
  const progress = ((currentStep + 1) / totalSteps) * 100;

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  return (
    <div className="page-container" style={{ '--theme-color': themeColor }}>
      {/* --- Header --- */}
      <header className={styles.header}>
        <Link href={`/biomes/${slug}`} className={styles.backBtn}>
          <ChevronLeft size={16} /> BACK TO BIOME
        </Link>
        <div className={styles.titleArea}>
          <div className={styles.metaRow}>
            <span className={styles.difficulty}>{lesson.difficulty.toUpperCase()}</span>
          </div>
          <h1 className={styles.title}>{lesson.title}</h1>
        </div>
      </header>

      {/* --- Main Layout --- */}
      <div className={styles.mainLayout}>
        <div className={styles.contentColumn}>
          
          <div className={styles.hudProgress}>
            <span className={styles.sectorId}>SECTION {String(currentStep + 1).padStart(2, '0')}</span>
            <div className={styles.progressBar}>
              <motion.div 
                className={styles.progressFill}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
              />
            </div>
            <span className={styles.percentage}>{Math.round(progress)}%</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {currentStep < sections.length ? (
                <section className={styles.contentSection}>
                  <div className={styles.scanlineOverlay} />
                  <h2 className={styles.sectionHeading}>
                    <span className={styles.sectionIdx}>0{currentStep + 1}</span> {sections[currentStep].heading}
                    <span className={styles.terminalCursor}>_</span>
                  </h2>
                  <div className={styles.sectionText}>
                    {sections[currentStep].content}
                  </div>
                  
                  <div className={styles.navControls}>
                    <NeuBrutalButton 
                      onClick={handlePrev} 
                      disabled={currentStep === 0}
                      color="var(--secondary)"
                    >
                      PREVIOUS
                    </NeuBrutalButton>
                    <NeuBrutalButton onClick={handleNext} color="var(--theme-color)">
                      NEXT SECTION <ArrowRight size={18} />
                    </NeuBrutalButton>
                  </div>
                </section>
              ) : (
                /* --- Quiz Step --- */
                lesson.quiz && lesson.quiz.length > 0 && (
                  <section className={styles.quizSection} id="quiz">
                    <div className={styles.scanlineOverlay} />
                    <div className={styles.quizHeader}>
                      <Award size={16} /> KNOWLEDGE ASSESSMENT
                    </div>
                    <h3 className={styles.question}>{lesson.quiz[0].question_text}</h3>
                    
                    <div className={styles.options}>
                      {lesson.quiz[0].options_json.map((option, idx) => {
                        const isSelected = selectedOption === idx;
                        const isCorrect = idx === lesson.quiz[0].correct_index;
                        const showResult = selectedOption !== null;
                        
                        let btnClass = styles.optionBtn;
                        if (showResult && isCorrect) btnClass += ` ${styles.correct}`;
                        if (showResult && isSelected && !isCorrect) btnClass += ` ${styles.incorrect}`;
                        if (showResult && !isSelected && !isCorrect) btnClass += ` ${styles.disabled}`;

                        return (
                          <button 
                            key={idx}
                            className={btnClass}
                            onClick={() => handleOptionSelect(idx)}
                            disabled={selectedOption !== null}
                          >
                            <span className={styles.optionLetter}>{String.fromCharCode(65 + idx)}</span>
                            {option}
                          </button>
                        );
                      })}
                    </div>

                    {showExplanation && (
                      <div className={styles.feedbackArea}>
                        <div className={styles.feedbackHeader} style={{ color: selectedOption === lesson.quiz[0].correct_index ? 'var(--theme-color)' : 'var(--error)' }}>
                          {selectedOption === lesson.quiz[0].correct_index ? 
                            <><CheckCircle2 size={16} /> VALIDATED: CORRECT</> : 
                            <><AlertCircle size={16} /> ERROR: INCORRECT ANALYSIS</>
                          }
                        </div>
                        <p className={styles.explanation}>{lesson.quiz[0].explanation}</p>
                        {xpAwarded && (
                          <div className={styles.xpAwarded}>
                            <Zap size={14} fill="var(--border)" /> +{lesson.xp_reward} XP COLLECTED
                          </div>
                        )}
                        
                        <div className={styles.navControls}>
                          <NeuBrutalButton onClick={handlePrev} color="var(--secondary)">
                            PREVIOUS
                          </NeuBrutalButton>
                          <NeuBrutalButton 
                            color="var(--theme-color)" 
                            onClick={() => router.push(`/biomes/${slug}`)}
                          >
                            FINISH LESSON
                          </NeuBrutalButton>
                        </div>
                      </div>
                    )}

                    {!showExplanation && (
                      <div className={styles.navControls}>
                        <NeuBrutalButton onClick={handlePrev} color="var(--secondary)">
                          PREVIOUS
                        </NeuBrutalButton>
                      </div>
                    )}
                  </section>
                )
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* --- Unified Sidebar --- */}
        <aside className={styles.sidebar}>
          <div className={styles.unifiedCard}>
            <div className={styles.scrollArea}>
              {/* Terms Section */}
              <div className={styles.scrollSection}>
                <div className={styles.sidebarHeader}>
                  <Globe size={14} /> KEY TERMINOLOGY
                </div>
                <div className={styles.termsGrid}>
                  {lesson.key_terms?.slice(0, 5).map((termObj, i) => {
                    const term = typeof termObj === 'string' ? termObj : termObj.term;
                    const description = termObj.description || "A key concept related to this environmental topic.";
                    return (
                      <div key={i} className={styles.termItem}>
                        <div className={styles.termDot} /> 
                        <span className={styles.termText}>{term}</span>
                        <div className={styles.termTooltip}>{description}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Example Section */}
              <div className={styles.scrollSection}>
                <div className={styles.sidebarHeader}>
                  <BarChart size={14} /> REAL-WORLD EXAMPLE
                </div>
                <div className={styles.sidebarBody}>
                  {lesson.content_json?.real_world_example || "Case study data pending..."}
                </div>
              </div>

              {/* Action Section */}
              <div className={styles.scrollSection}>
                <div className={styles.sidebarHeader}>
                  <Zap size={14} /> TAKE ACTION
                </div>
                <div className={styles.sidebarBody}>
                  {lesson.content_json?.take_action && lesson.content_json.take_action.length > 0 ? (
                    <ul className={styles.actionList}>
                      {lesson.content_json.take_action.map((action, i) => (
                        <li key={i}>{action}</li>
                      ))}
                    </ul>
                  ) : (
                    "Action items pending..."
                  )}
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
