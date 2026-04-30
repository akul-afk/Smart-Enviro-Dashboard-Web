'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Sidebar.module.css';
import { useUser } from '@/context/UserContext';
import { 
  LayoutDashboard, 
  Globe, 
  BarChart2, 
  FlaskConical, 
  Zap,
  LogOut,
  Leaf,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const NAV_ITEMS = [
  { href: '/',              icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
  { href: '/biomes',        icon: <Globe size={20} />,           label: 'Knowledge Biomes' },
  { href: '/data',          icon: <BarChart2 size={20} />,       label: 'Data Explorer' },
  { href: '/phenomena',     icon: <FlaskConical size={20} />,    label: 'Phenomena Lab' },
  { href: '/quiz',          icon: <Zap size={20} />,             label: 'Quiz Center' },
];

export default function Sidebar() {
  const { user, logout } = useUser();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();

  if (!user) return null;

  return (
    <aside className={`${styles.sidebar} ${isCollapsed ? styles.collapsed : ''}`}>
      {/* Toggle Button */}
      <button 
        className={styles.toggleBtn} 
        onClick={() => setIsCollapsed(!isCollapsed)}
        aria-label={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
      >
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      {/* Logo */}
      <div className={styles.logoContainer}>
        <div className={styles.logoIcon}>
          <Leaf size={28} color="var(--primary)" />
        </div>
        {!isCollapsed && (
          <>
            <span className={styles.logoText}>EcoSmart</span>
            <span className={styles.logoTag}>EDU</span>
          </>
        )}
      </div>

      {/* Navigation */}
      <nav className={styles.nav}>
        {!isCollapsed && <span className={styles.navLabel}>NAVIGATION</span>}
        {NAV_ITEMS.map(item => {
          const isActive = pathname === item.href || 
            (item.href !== '/' && pathname.startsWith(item.href));
          return (
            <Link 
              key={item.href}
              href={item.href} 
              className={`${styles.navItem} ${isActive ? styles.navItemActive : ''} ${isCollapsed ? styles.navItemCollapsed : ''}`}
              title={isCollapsed ? item.label : ''}
            >
              {isActive && <div className={styles.activeBar}></div>}
              <span className={styles.navIcon}>{item.icon}</span>
              {!isCollapsed && <span className={styles.navText}>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Profile & Logout */}
      <div className={styles.footer}>
        <div className={styles.profileSection}>
          <div className={styles.avatar}>
            {(user.username || 'O').charAt(0).toUpperCase()}
          </div>
          {!isCollapsed && (
            <div className={styles.userInfo}>
              <div className={styles.userName}>{user.username || 'Student'}</div>
              <div className={styles.userEmail}>{user.email}</div>
            </div>
          )}
        </div>
        
        <button className={styles.logoutBtn} onClick={logout}>
          <LogOut size={16} />
          {!isCollapsed && <span>LOGOUT</span>}
        </button>
      </div>
    </aside>
  );
}
