'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from '../styles/Navbar.module.css';
import Image from 'next/image';
import PetNestLogo from '../assets/logo.png'; 
import { useRouter } from 'next/navigation';

const Navbar: React.FC = () => {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    
    const adminStatus = localStorage.getItem('isAdminLoggedIn') === 'true';
    setIsAdminLoggedIn(adminStatus);
  }, []);

  const handleLogout = () => {
    
    localStorage.removeItem('isAdminLoggedIn');
    setIsAdminLoggedIn(false);
    router.push('/auth'); 
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <Link href="/">
          <Image src={PetNestLogo} alt="PetNest Logo" width={120} height={30} />
        </Link>
      </div>
      <ul className={styles.navLinks}>
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="#">Shop</Link>
        </li>
        <li>
          <Link href="#">About Us</Link>
        </li>
        <li>
          <Link href="#">Blogs</Link>
        </li>
        {isAdminLoggedIn ? (
          <>
            <li>
              <Link href="/dashboard">Dashboard</Link>
            </li>
            <li>
              <button onClick={handleLogout} className={styles.logoutButton}>
                Logout
              </button>
            </li>
          </>
        ) : (
          <li>
            <Link href="/auth">Sign In</Link>
          </li>
        )}
      </ul>
      <div className={styles.icons}>
        <span>🔍</span>
        <span>👤</span>
        <span>❤️</span>
        <span>🛒</span>
      </div>
    </nav>
  );
};

export default Navbar;
