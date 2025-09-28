'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from '../auth/auth.module.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Auth: React.FC = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const adminCredentials = {
    email: 'admin@gmail.com',
    password: '123',
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === adminCredentials.email && password === adminCredentials.password) {
      localStorage.setItem('isAdminLoggedIn', 'true');
      router.push('/dashboard');
    } else {
      setError('Invalid email or password!');
    }
  };

  const toggleAuthForm = () => {
    setIsRegister(!isRegister);
    setError('');
  };

  return (
    <>
      <Navbar />
      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.logoWrapper}>
            <span className={styles.logo}>🐾 Petiza</span>
          </div>
          <h2 className={styles.title}>{isRegister ? 'REGISTER' : 'Great to have you back!'}</h2>
          {isRegister ? (
            <form className={styles.form}>
              <input
                type="email"
                placeholder="Email address"
                className={styles.input}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                type="password"
                placeholder="Password"
                className={styles.input}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button type="submit" className={styles.actionButton} onClick={handleLogin}>
                Register
              </button>
              <button
                type="button"
                className={styles.toggleButton}
                onClick={toggleAuthForm}
              >
                Back to login
              </button>
            </form>
          ) : (
            <form className={styles.form} onSubmit={handleLogin}>
              <input
                type="email"
                placeholder="Email address"
                className={styles.input}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                type="password"
                placeholder="Password"
                className={styles.input}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <a href="#" className={styles.forgotPassword}>
                Forgot your password?
              </a>
              {error && <p className={styles.error}>{error}</p>}
              <button type="submit" className={styles.actionButton}>
                Log in
              </button>
              <div className={styles.register}>
                <p>
                  Don’t have an account?{' '}
                  <a href="#" onClick={toggleAuthForm}>
                    Register now
                  </a>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Auth;

