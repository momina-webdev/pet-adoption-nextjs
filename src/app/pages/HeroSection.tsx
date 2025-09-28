import React from 'react';
import Image from 'next/image';
import styles from '../styles/HeroSection.module.css';
import HeroBackground from '../assets/hero-img.webp';

const HeroSection: React.FC = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.textContent}>
        <h4 className={styles.shopName}>PETIZA SHOP</h4>
        <h1 className={styles.mainHeading}>A Pet Lovers Paradise</h1>
        <p className={styles.subtitle}>
        Discover adorable pets waiting to become part of your family. Whether you're looking for a playful pup, a cuddly kitten, or a unique furry friend, we make adoption easy and heartwarming.
        </p>
        <button className={styles.shopButton}>Shop Now</button>
      </div>
      <div className={styles.imageContainer}>
        <Image
          src={HeroBackground.src}
          alt="Hero Background"
          layout="fill"
          objectFit="cover"
          className={styles.backgroundImage}
        />
      </div>
    </section>
  );
};

export default HeroSection;
