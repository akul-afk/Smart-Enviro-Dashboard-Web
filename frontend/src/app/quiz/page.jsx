'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './quiz.module.css';
import { useUser } from '@/context/UserContext';
import { NeuBrutalButton } from '@/shared/components/ui/NeuBrutalButton';
import { 
  Brain, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  RefreshCw, 
  Home, 
  Trophy, 
  Star, 
  BarChart,
  Lightbulb,
  ChevronRight,
  Book,
  Zap
} from 'lucide-react';

// Unique Quiz Icons
import { TechSeedling, DataSphere, CyberStrike } from '@/features/quiz/SpecialQuizIcons';

const API_BASE = 'http://127.0.0.1:8000';

/**
 * QuizPage — Web Version
 * Data Source: fetches questions from PostgreSQL database (general_quiz_questions table) via /api/quiz/questions
 */
export default function QuizPage() {
  const { user } = useUser();
  const router = useRouter();
  
  // State: 'selection' | 'loading' | 'quiz' | 'submitting' | 'results' | 'error'
  const [stage, setStage] = useState('selection');
  const [mode, setMode] = useState('mixed');
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [elapsedSecs, setElapsedSecs] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [resultData, setResultData] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [showQuitConfirm, setShowQuitConfirm] = useState(false);

  const timerRef = useRef(null);

  // Timer logic
  useEffect(() => {
    if (timerActive) {
      timerRef.current = setInterval(() => {
        setElapsedSecs(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [timerActive]);

  // Actions
  const startQuiz = async (selectedMode) => {
    setMode(selectedMode);
    setStage('loading');
    setElapsedSecs(0);
    setCurrentIdx(0);
    setScore(0);
    
    try {
      const res = await fetch(`${API_BASE}/api/quiz/questions?mode=${selectedMode}`);
      if (!res.ok) throw new Error('Failed to fetch questions');
      const data = await res.json();
      setQuestions(data);
      setStage('quiz');
      setTimerActive(true);
    } catch (err) {
      setErrorMessage(err.message);
      setStage('error');
    }
  };

  const handleAnswer = (idx) => {
    if (answered) return;
    setSelectedIdx(idx);
    setAnswered(true);
    
    const currentQ = questions[currentIdx];
    if (idx === currentQ.correct_index) {
      setScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setAnswered(false);
      setSelectedIdx(null);
      setShowExplanation(false);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = async () => {
    setTimerActive(false);
    setStage('submitting');
    
    try {
      const res = await fetch(`${API_BASE}/api/quiz/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: user.id,
          correct: score,
          total: questions.length,
          mode: mode,
          time_secs: elapsedSecs
        })
      });
      
      if (!res.ok) throw new Error('Failed to submit quiz results');
      const data = await res.json();
      setResultData(data);
      setStage('results');
    } catch (err) {
      setErrorMessage(err.message);
      setStage('error');
    }
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const quitQuiz = () => {
    setTimerActive(false);
    setShowQuitConfirm(false);
    setStage('selection');
  };

  // Render Helpers
  const renderSelection = () => (
    <div className={styles.selectionScreen}>
      <header className={styles.selectionHeader}>
        <div className={styles.networkTag}>
          <Brain size={14} /> KNOWLEDGE ASSESSMENT: READY
        </div>
        <motion.h1 
          initial={{ y: -20, opacity: 0 }} 
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Brain size={48} color="var(--primary)" /> QUIZ CENTER
        </motion.h1>
        <div className={styles.headerUnderline} />
        <p>Test your environmental knowledge and earn rewards. Tactical learning system online.</p>
      </header>

      <div className={styles.modeGrid}>
        <ModeCard 
          icon={<TechSeedling size={48} className={styles.leafIcon} />} 
          title="Easy Mode" 
          desc="Beginner-level environmental questions." 
          badge="10 QUESTIONS" 
          color="var(--primary)"
          onClick={() => startQuiz('easy')}
        />
        <ModeCard 
          icon={<DataSphere size={48} className={styles.globeIcon} />} 
          title="Mixed Mode" 
          desc="Randomized questions from all difficulty levels." 
          badge="10 QUESTIONS" 
          color="var(--secondary)"
          onClick={() => startQuiz('mixed')}
        />
        <ModeCard 
          icon={<CyberStrike size={48} className={styles.zapIcon} />} 
          title="Challenge" 
          desc="More questions, higher difficulty, bonus XP!" 
          badge="20 Q · 1.5× XP" 
          color="var(--accent-coral)"
          onClick={() => startQuiz('challenge')}
        />
      </div>

      <div className={styles.xpInfo}>
        <Lightbulb size={18} />
        <span><b>REWARDS:</b> 15 XP per correct · +40 bonus at 80% · +40 for perfect score</span>
      </div>
    </div>
  );

  const renderQuiz = () => {
    const q = questions[currentIdx];
    const progressPct = ((currentIdx + 1) / questions.length) * 100;
    
    return (
      <div className={styles.quizCard}>
        <div className={styles.quizTop}>
          <div className={styles.questionProgress}>QUESTION {currentIdx + 1} OF {questions.length}</div>
          <div className={styles.quizTimer}>
            <Clock size={18} /> {formatTime(elapsedSecs)}
          </div>
          <button 
            className={styles.quitLinkBtn}
            onClick={() => {
              setTimerActive(false);
              setShowQuitConfirm(true);
            }}
          >
            <AlertTriangle size={16} /> QUIT
          </button>
        </div>
        
        <div className={styles.progressBarTrack}>
          <motion.div 
            className={styles.progressBarFill} 
            initial={{ width: 0 }}
            animate={{ width: `${progressPct}%` }}
          />
        </div>

        <div className={styles.topicTag}>
          <Book size={14} /> {(q.topic_tag ? q.topic_tag.replace(/_/g, ' ') : 'Environmental Science')}
        </div>

        <h2 className={styles.questionText}>{q.question_text}</h2>

        <div className={styles.optionsList}>
          {q.options.map((opt, i) => {
            let stateClass = '';
            if (answered) {
              if (i === q.correct_index) stateClass = styles.optionCorrect;
              else if (i === selectedIdx) stateClass = styles.optionIncorrect;
              else stateClass = styles.optionDimmed;
            }
            
            return (
              <button 
                key={i}
                className={`${styles.optionBtn} ${stateClass}`}
                onClick={() => handleAnswer(i)}
                disabled={answered}
              >
                <span className={styles.optionLetter}>{String.fromCharCode(65 + i)}</span>
                {opt}
              </button>
            );
          })}
        </div>

        <AnimatePresence>
          {answered && (
            <motion.div 
              className={styles.feedbackArea}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className={styles.resultMessage}>
                {selectedIdx === q.correct_index ? (
                  <><CheckCircle size={24} color="var(--primary)" /> Correct!</>
                ) : (
                  <><AlertTriangle size={24} color="#ffb5ab" /> Incorrect — answer is {String.fromCharCode(65 + q.correct_index)}</>
                )}
              </div>

              {q.explanation && (
                <div className={styles.explanationContainer}>
                  <button 
                    className={styles.toggleExpBtn}
                    onClick={() => setShowExplanation(!showExplanation)}
                  >
                    <Lightbulb size={16} /> {showExplanation ? 'Hide' : 'Show'} Explanation
                  </button>
                  {showExplanation && (
                    <div className={styles.explanationBox}>
                      <h4>EXPLANATION</h4>
                      <p>{q.explanation}</p>
                    </div>
                  )}
                </div>
              )}

              <div className={styles.quizActions}>
                <NeuBrutalButton color="var(--primary)" onClick={nextQuestion}>
                  {currentIdx === questions.length - 1 ? 'FINISH QUIZ' : 'NEXT QUESTION'} <ChevronRight size={18} />
                </NeuBrutalButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  const renderResults = () => {
    const { correct, total, percentage, total_xp, leveled_up, level, bonus_xp, perfect_bonus, multiplier } = resultData;
    
    return (
      <motion.div 
        className={styles.resultsCard}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <div className={styles.trophyIcon}>
          {percentage >= 80 ? <Trophy size={80} color="#FFD700" /> : (percentage >= 50 ? <Star size={80} color="var(--secondary)" /> : <BarChart size={80} color="var(--accent-coral)" />)}
        </div>
        
        <h2 className={styles.resultsTitle}>
          {percentage === 100 ? 'PERFECT SCORE!' : (percentage >= 80 ? 'EXCELLENT WORK!' : 'QUIZ COMPLETE!')}
        </h2>
        
        <div className={styles.finalScore}>{correct}/{total}</div>

        <div className={styles.statsBreakdown}>
          <div className={styles.statRow}>
            <span>XP EARNED</span>
            <span className={styles.statValue} style={{ color: '#FFD700' }}>+{total_xp} XP</span>
          </div>
          <div className={styles.statRow}>
            <span>ACCURACY</span>
            <span>{percentage}%</span>
          </div>
          <div className={styles.statRow}>
            <span>TIME TAKEN</span>
            <span>{formatTime(elapsedSecs)}</span>
          </div>
          
          {bonus_xp > 0 && (
            <div className={styles.statRow}>
              <span>80%+ BONUS</span>
              <span className={styles.statValue}>+{bonus_xp} XP</span>
            </div>
          )}
          {perfect_bonus > 0 && (
            <div className={styles.statRow}>
              <span>PERFECT BONUS</span>
              <span className={styles.statValue}>+{perfect_bonus} XP</span>
            </div>
          )}
          {multiplier > 1 && (
            <div className={styles.statRow}>
              <span>DIFFICULTY MULTIPLIER</span>
              <span className={styles.statValue}>×{multiplier}</span>
            </div>
          )}
        </div>

        {leveled_up && (
          <div className={styles.levelUpPill}>
            <Zap size={16} /> LEVELED UP TO LEVEL {level}!
          </div>
        )}

        <div className={styles.actions}>
          <NeuBrutalButton color="var(--primary)" onClick={() => setStage('selection')}>
            <RefreshCw size={18} /> TRY AGAIN
          </NeuBrutalButton>
          <NeuBrutalButton color="var(--secondary)" onClick={() => router.push('/')}>
            <Home size={18} /> DASHBOARD
          </NeuBrutalButton>
        </div>
      </motion.div>
    );
  };

  const renderLoading = (msg) => (
    <div className={styles.loadingScreen}>
      <div className={styles.spinner}></div>
      <p>{msg || 'Initializing quiz engine...'}</p>
    </div>
  );

  return (
    <div className={styles.quizContainer}>
      
      {stage === 'selection' && renderSelection()}
      {stage === 'loading' && renderLoading('Fetching questions...')}
      {stage === 'quiz' && renderQuiz()}
      {stage === 'submitting' && renderLoading('Calculating rewards...')}
      {stage === 'results' && renderResults()}
      
      {stage === 'error' && (
        <div className={styles.errorScreen}>
          <AlertTriangle size={64} color="var(--accent-coral)" />
          <h2>SYSTEM ERROR</h2>
          <p>{errorMessage}</p>
          <NeuBrutalButton color="var(--primary)" onClick={() => setStage('selection')}>
            BACK TO MENU
          </NeuBrutalButton>
        </div>
      )}

      {/* Quit Confirmation Dialog */}
      <AnimatePresence>
        {showQuitConfirm && (
          <div className={styles.dialogOverlay}>
            <motion.div 
              className={styles.dialogCard}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <div className={styles.dialogIcon}>
                <AlertTriangle size={48} />
              </div>
              <h2 className={styles.dialogTitle}>ABORT ASSESSMENT?</h2>
              <p className={styles.dialogText}>
                Your current progress will be lost. This action cannot be undone. 
                Are you sure you want to exit the quiz?
              </p>
              <div className={styles.dialogActions}>
                <NeuBrutalButton 
                  color="#fff" 
                  onClick={() => {
                    setShowQuitConfirm(false);
                    setTimerActive(true);
                  }}
                >
                  STAY
                </NeuBrutalButton>
                <NeuBrutalButton 
                  color="var(--accent-coral)" 
                  onClick={quitQuiz}
                >
                  QUIT
                </NeuBrutalButton>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ModeCard({ icon, title, desc, badge, color, onClick }) {
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const [activeTheme, setActiveTheme] = useState(color);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setMousePosition({ x, y });

      // Corner-based theme switching
      if (x < 25 && y < 25) setActiveTheme('var(--primary)');
      else if (x > 75 && y < 25) setActiveTheme('var(--secondary)');
      else if (x < 25 && y > 75) setActiveTheme('var(--accent-coral)');
      else if (x > 75 && y > 75) setActiveTheme('#FFD700'); // Gold for bottom-right corner
      else setActiveTheme(color); // Default back to original
    }
  };

  const handleMouseLeave = () => {
    setActiveTheme(color);
  };

  return (
    <motion.div 
      ref={cardRef}
      className={styles.modeCard}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ 
        '--accent': activeTheme,
        '--mouse-x': `${mousePosition.x}%`,
        '--mouse-y': `${mousePosition.y}%`
      }}
    >
      <div className={styles.scanline} />
      <div className={styles.bgEffect} />
      
      {/* Corner Brackets */}
      <div className={`${styles.bracket} ${styles.tl}`} />
      <div className={`${styles.bracket} ${styles.tr}`} />
      <div className={`${styles.bracket} ${styles.bl}`} />
      <div className={`${styles.bracket} ${styles.br}`} />

      <div className={styles.modeIconBox}>
        {icon}
      </div>

      <h3 className={styles.modeTitle}>{title}</h3>
      <p className={styles.modeDesc}>{desc}</p>
      
      <div className={styles.modeBadge}>
        {badge}
      </div>

      <div className={styles.modeAction}>
        START →
      </div>
    </motion.div>
  );
}
