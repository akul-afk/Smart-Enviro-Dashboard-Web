'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import styles from './page.module.css';
import { useUser } from '@/context/UserContext';
import { PlanetIcon } from '@/shared/components/ui/EnvironmentalGraphics';
import { NeuBrutalButton } from '@/shared/components/ui/NeuBrutalButton';
import { 
  BarChart2, 
  Flame, 
  GraduationCap, 
  FileText, 
  Leaf, 
  Target, 
  Rocket, 
  BookOpen, 
  FlaskConical, 
  Trophy,
  Zap,
  AlertTriangle
} from 'lucide-react';

const API_BASE = 'http://127.0.0.1:8000';

export default function Home() {
  const { user, loading: authLoading } = useUser();
  const [homeData, setHomeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/start');
      return;
    }

    async function fetchHome() {
      if (!user) return;
      try {
        const homeRes = await fetch(`${API_BASE}/api/user/${user.id}/home`);

        if (!homeRes.ok) {
          throw new Error('SYSTEM_OFFLINE_OR_UNAUTHORIZED');
        }

        setHomeData(await homeRes.json());
        setError(false);
        
      } catch (err) {
        console.error('Home data fetch failed:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    
    if (user) {
      fetchHome();
    }
  }, [user, authLoading, router]);


  const stats = homeData?.stats || {};
  const progress = homeData?.progress || {};
  const nextBadges = homeData?.next_badges || [];

  const streakDays = stats.streak_days || 0;
  const level = stats.level ?? stats.current_level ?? 1;
  const totalXp = stats.total_xp || 0;
  const xpInLevel = stats.xp_in_level || (totalXp % 5000);
  const xpNeeded = stats.xp_needed || 5000;
  const progressPct = stats.progress_pct || Math.round((xpInLevel / xpNeeded) * 100);

  if (authLoading || (user && loading)) {
    return (
      <div className="page-container">
        <div className={styles.loadingState}>
          <div className={styles.spinner}></div>
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // Fallback if somehow not redirected but no user
  if (!user) return null;

  if (error) {
    return (
      <div className="page-container">
        <div className={styles.errorContainer}>
          <div className={styles.errorIcon}>
            <AlertTriangle size={48} />
          </div>
          <h2 className={styles.errorTitle}>CONNECTION FAILURE</h2>
          <p className={styles.errorText}>
            Unable to establish link with the central database. 
            The backend system might be offline or undergoing maintenance.
          </p>
          <div className={styles.retryBtn}>
            <NeuBrutalButton 
              color="var(--error)" 
              onClick={() => {
                setLoading(true);
                setError(false);
                // fetchHome is defined inside useEffect, so we need a way to trigger it.
                // Actually, since this is a functional component, we can just trigger a re-render
                // or move fetchHome outside or use a state toggle.
                // I'll wrap fetchHome in a useCallback or just refresh the page for simplicity
                // but a better way is a 'refresh' state.
                window.location.reload();
              }}
            >
              RE-INITIATE SEQUENCE
            </NeuBrutalButton>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      className="page-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      
      {/* ── Header Row ── */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.networkTag}>
            <Target size={14} /> SYSTEM STATUS: ONLINE
          </div>
          <h1 className={styles.greeting}>
            Welcome back, <span className={styles.username}>{stats.username || user.username || 'Student'}</span>
          </h1>
          <p className={styles.subtitle}>
            Your environmental learning journey continues. System active.
          </p>
        </div>
        <div className={styles.streakBadge}>
          <span className={styles.streakFire}>
            {streakDays >= 3 ? <Flame size={24} color="var(--accent-coral)" /> : <Zap size={24} />}
          </span>
          <div className={styles.streakText}>
            <span className={styles.streakCount}>{streakDays}</span>
            <span className={styles.streakLabel}>Day Streak</span>
          </div>
        </div>
      </header>

      {/* ── Stats Grid ── */}
      <motion.section 
        className={styles.statsGrid}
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
        <StatItem label="TOTAL XP" value={totalXp.toLocaleString()} color="var(--primary)" />
        <StatItem label="RANK" value={homeData?.competitive?.rank_name || 'NOVICE'} color="var(--secondary)" />
        <StatItem label="COURSES" value={progress.lessons_completed || 0} color="#FFB5AB" />
        <StatItem label="GLOBAL RANK" value={homeData?.competitive?.global_rank ? `#${homeData.competitive.global_rank.toLocaleString()}` : '---'} color="#FFD700" />
      </motion.section>

      {/* ── XP Status Panel ── */}
      <section className={styles.xpPanel}>
        <div className={styles.xpTopRow}>
          <div className={styles.xpLevelBlock}>
            <PlanetIcon size={40} className={styles.xpPlanet} />
            <span className={styles.xpLevelText}>Level {level}</span>
          </div>
          <div className={styles.xpValueBlock}>
            <span className={styles.xpValue}>{totalXp.toLocaleString()}</span>
            <span className={styles.xpUnit}>XP</span>
          </div>
        </div>
        <div className={styles.xpBarTrack}>
          <div
            className={styles.xpBarFill}
            style={{ width: `${progressPct}%` }}
          >
            <div className={styles.xpBarGlow}></div>
          </div>
        </div>
        <div className={styles.xpDetail}>
          <span>{xpInLevel} / {xpNeeded} XP to Level {level + 1}</span>
          <span className={styles.xpPct}>{progressPct}%</span>
        </div>
      </section>

      {/* ── Progress Cards Row ── */}
      <section className={styles.progressRow}>
        <ProgressCard
          icon={<GraduationCap size={20} />}
          label="Learning"
          pct={progress.learning_pct || 0}
          color="var(--primary)"
          detail={`${progress.lessons_completed || 0}/${progress.total_lessons || 20} lessons`}
        />
        <ProgressCard
          icon={<FileText size={20} />}
          label="Quizzes"
          pct={progress.analytics_pct || 0}
          color="#FFB5AB"
          detail={`${progress.quizzes_completed || 0}/${progress.total_quizzes || 20} quizzes`}
        />
        <ProgressCard
          icon={<Leaf size={20} />}
          label="Sustainability"
          pct={progress.sustainability_pct || 0}
          color="var(--secondary)"
          detail={`${progress.challenges_completed || 0}/${progress.total_challenges || 10} challenges`}
        />
      </section>


      {/* ── Next Badges Section ── */}
      {nextBadges.length > 0 && (
        <section className={styles.badgesSection}>
          <h3 className={styles.sectionTitle}>
            <span className={styles.sectionIcon}><Target size={24} /></span>
            Next Milestones
          </h3>
          <div className={styles.badgesRow}>
            {nextBadges.map((badge, i) => (
              <div key={i} className={styles.badgeCard}>
                <div className={styles.badgeHeader}>
                  <span className={styles.badgeName}>{badge.name}</span>
                  <span className={styles.badgePct}>{badge.progress_pct}%</span>
                </div>
                <div className={styles.badgeBarTrack}>
                  <div
                    className={styles.badgeBarFill}
                    style={{ width: `${badge.progress_pct}%` }}
                  ></div>
                </div>
                <span className={styles.badgeDetail}>
                  {badge.current}/{badge.threshold}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}


      {/* ── Action Grid ── */}
      <section className={styles.actionGrid}>
        <div className={styles.actionCard} style={{ '--accent': 'var(--secondary)' }}>
          <div className={styles.cardDecoration}><Zap size={60} /></div>
          <h3 className={styles.cardTitle}>PRACTICE QUIZ</h3>
          <p className={styles.cardDesc}>Test your knowledge with randomized environmental challenges.</p>
          <NeuBrutalButton color="var(--secondary)" onClick={() => router.push('/quiz')}>
            START SESSION
          </NeuBrutalButton>
          <div className="corner-tl" /> <div className="corner-tr" />
          <div className="corner-bl" /> <div className="corner-br" />
        </div>
        <div className={styles.actionCard} style={{ '--accent': '#FFB5AB' }}>
          <div className={styles.cardDecoration}><FlaskConical size={60} /></div>
          <h3 className={styles.cardTitle}>PHENOMENA LAB</h3>
          <p className={styles.cardDesc}>Run high-fidelity climate simulations and observe outcomes.</p>
          <NeuBrutalButton color="#FFB5AB" onClick={() => router.push('/phenomena')}>
            ENTER LAB
          </NeuBrutalButton>
          <div className="corner-tl" /> <div className="corner-tr" />
          <div className="corner-bl" /> <div className="corner-br" />
        </div>
      </section>

      {/* ── Quick Actions ── */}
      <section className={styles.actionsSection}>
        <h3 className={styles.sectionTitle}>
          <span className={styles.sectionIcon}><Rocket size={24} /></span>
          QUICK ACCESS COMMANDS
        </h3>
        <div className={styles.actionsGrid}>
          <QuickActionLink 
            href="/biomes" 
            icon={<BookOpen size={24} />} 
            title="KNOWLEDGE BIOMES" 
            desc="Explore ecosystems through high-fidelity modules."
            accent="var(--primary)"
          />
          <QuickActionLink 
            href="/phenomena" 
            icon={<FlaskConical size={24} />} 
            title="PHENOMENA LAB" 
            desc="Simulate climate scenarios and environmental impacts."
            accent="var(--secondary)"
          />
          <QuickActionLink 
            href="/data" 
            icon={<BarChart2 size={24} />} 
            title="DATA EXPLORER" 
            desc="Analyze live environmental datasets and metrics."
            accent="#FFD700"
          />
          <QuickActionLink 
            href="/quiz" 
            icon={<Zap size={24} />} 
            title="QUIZ CENTER" 
            desc="Test your environmental knowledge and earn bonus XP."
            accent="var(--secondary)"
          />
        </div>
      </section>
    </motion.div>
  );
}

function StatItem({ label, value, color }) {
  return (
    <motion.div 
      className={styles.brutalStatItem}
      whileHover={{ y: -4, x: -4, boxShadow: "8px 8px 0px 0px var(--primary)", borderColor: "var(--primary)" }}
    >
      <div className={styles.statLabel} style={{ color }}>{label}</div>
      <div className={styles.statValue}>{value}</div>
    </motion.div>
  );
}

function ProgressCard({ icon, label, pct, color, detail }) {
  return (
    <motion.div 
      className={styles.brutalProgressCard}
      whileHover={{ y: -4, x: -4, boxShadow: "8px 8px 0px 0px var(--primary)", borderColor: "var(--primary)" }}
    >
      <div className={styles.progressHeader}>
        <div className={styles.progressIcon} style={{ backgroundColor: color }}>{icon}</div>
        <div className={styles.progressInfo}>
          <span className={styles.progressLabel}>{label}</span>
          <span className={styles.progressPct}>{pct}%</span>
        </div>
      </div>
      <div className={styles.progressTrack}>
        <motion.div 
          className={styles.progressFill}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          style={{ backgroundColor: color }}
        />
      </div>
      <div className={styles.progressDetail}>{detail}</div>
    </motion.div>
  );
}

function QuickActionLink({ href, icon, title, desc, accent }) {
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const cardRef = useState(null);

  const handleMouseMove = (e) => {
    if (e.currentTarget) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setMousePosition({ x, y });
    }
  };

  return (
    <Link 
      href={href} 
      className={styles.brutalActionCard} 
      style={{ 
        '--accent': accent,
        '--mouse-x': `${mousePosition.x}%`,
        '--mouse-y': `${mousePosition.y}%`
      }}
      onMouseMove={handleMouseMove}
    >
      <div className={styles.brutalActionIcon}>{icon}</div>
      <div className={styles.brutalActionContent}>
        <h4>{title}</h4>
        <p>{desc}</p>
      </div>
      <div className={styles.brutalActionArrow}>→</div>
    </Link>
  );
}

