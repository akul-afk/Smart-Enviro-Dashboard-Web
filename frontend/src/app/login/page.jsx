'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/context/UserContext';
import styles from './login.module.css';
import Link from 'next/link';
import { Leaf, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { NeuBrutalButton } from '@/shared/components/ui/NeuBrutalButton';
import { ForestFloorBackground } from '@/shared/components/ui/ForestFloorBackground';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ email: '', password: '', username: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useUser();
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (isLogin) {
      const res = await login(formData.username, formData.password);
      if (res.success) {
        router.push('/');
      } else {
        setError(res.error);
        setLoading(false);
      }
    } else {
      try {
        const res = await fetch('http://127.0.0.1:8000/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: formData.username, email: formData.username, password: formData.password }),
        });
        const data = await res.json();
        if (res.ok && data.success) {
          const loginRes = await login(formData.username, formData.password);
          if (loginRes.success) {
            router.push('/');
          }
        } else {
          setError(data.detail || data.error || 'Registration failed');
        }
      } catch (err) {
        setError('Network error. Is the backend running?');
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className={styles.container}>
      <ForestFloorBackground />
      
      <Link href="/start" className={styles.backBtn}>
        <ArrowLeft size={16} />
        <span>BACK TO START</span>
      </Link>

      <motion.div 
        className={styles.loginBox}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        <header className={styles.header}>
          <div className={styles.logo}>
            <Leaf size={32} />
          </div>
          <h1>ECOSMART EDU</h1>
          <p>{isLogin ? 'AUTHENTICATION REQUIRED' : 'NEW LEARNER REGISTRATION'}</p>
        </header>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label>IDENTIFIER</label>
            <input 
              type="text" 
              placeholder="username or email"
              value={formData.username}
              onChange={(e) => setFormData({...formData, username: e.target.value})}
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <label>ACCESS KEY</label>
            <input 
              type="password" 
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required
            />
          </div>

          {!isLogin && (
            <div className={styles.inputGroup}>
              <label>CONFIRM KEY</label>
              <input type="password" placeholder="••••••••" required />
            </div>
          )}

          {error && <div className={styles.error}>{error}</div>}

          <NeuBrutalButton 
            className={styles.submitBtn} 
            disabled={loading}
            color="var(--primary)"
          >
            {loading ? 'SIGNING IN...' : (isLogin ? 'LOGIN' : 'CREATE ACCOUNT')}
          </NeuBrutalButton>
        </form>

        <div className={styles.footer}>
          <button onClick={() => setIsLogin(!isLogin)} className={styles.toggleBtn}>
            {isLogin ? 'REQUEST NEW ACCESS ID' : 'EXISTING ID LOGIN'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
