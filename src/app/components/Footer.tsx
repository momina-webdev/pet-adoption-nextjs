import React from 'react';
import Image from 'next/image';
import styles from '../styles/Footer.module.css';
import logo from '../assets/logo.png'; 
import payment from '../assets/Payments3.png'; 

const Footer: React.FC = () => {
  return (
    <footer className={styles.footerContainer}>
      <div className={styles.topSection}>
        <div className={styles.column}>
          <h4>Shop</h4>
          <ul>
            <li>Search</li>
            <li>Home</li>
            <li>Shop</li>
            <li>New Arrivals</li>
            <li>Sale</li>
          </ul>
        </div>
        <div className={styles.column}>
          <h4>Information</h4>
          <ul>
            <li>Terms & Conditions</li>
            <li>Accessories</li>
            <li>Pagination</li>
            <li>Term of use</li>
          </ul>
        </div>
        <div className={styles.column}>
          <h4>About</h4>
          <ul>
            <li>Help Center</li>
            <li>Address Store</li>
            <li>Privacy Policy</li>
            <li>Pet Care</li>
            <li>New Arrivals</li>
          </ul>
        </div>
        <div className={styles.column}>
          <h4>Follow Us</h4>
          <ul className={styles.contact}>
            <li>📞 (646) 663-4575</li>
            <li>📠 (646) 968-0608</li>
            <li>📧 help@uitheme.com</li>
            <li>📍 1201 Broadway Suite 600</li>
          </ul>
          <div className={styles.socials}>
            <span>🌐</span>
            <span>🐦</span>
            <span>📸</span>
            <span>🎨</span>
          </div>
        </div>
        <div className={styles.column}>
          <h4>Newsletters</h4>
          <p>Be the first who learns about our great promotions!</p>
          <form className={styles.newsletterForm}>
            <input type="email" placeholder="Enter your email..." />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>
      <div className={styles.bottomSection}>
        <div className={styles.logoWrapper}>
          <Image src={logo} alt="PetNest Logo" width={150} height={50} />
        </div>
        <div className={styles.paymentMethods}>
          <Image src={payment.src} alt="Visa" width={180} height={40} />
          
        </div>
        <p className={styles.copyRight}>
          © Copyright 2024 | <span>PetnestStore</span> By Rabail | All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
