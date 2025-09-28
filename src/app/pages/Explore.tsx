import React from 'react';
import Image from 'next/image';
import styles from '../styles/Explore.module.css';
import img1 from '../assets/image-1.webp';
import img2 from '../assets/image-2.webp';
import img3 from '../assets/image-3.webp';

const Explore: React.FC = () => {
  return (
    <section className={styles.container}>
      <div className={`${styles.imageBox} ${styles.left}`}>
        <Image
          src={img1.src}
          alt="Food and toys"
          layout="fill"
          objectFit="cover"
          className={styles.image}
        />
      </div>

      <div className={`${styles.imageBox} ${styles.center}`}>
        <Image
          src={img2.src}
          alt="Collection"
          layout="fill"
          objectFit="cover"
          className={styles.image}
        />
        <div className={styles.overlayContent}>
          <h2>Collection New</h2>
          <button className={styles.shopButton}>Shop Now</button>
        </div>
      </div>

      <div className={`${styles.imageBox} ${styles.right}`}>
        <Image
          src={img3.src}
          alt="Dog looking at toys"
          layout="fill"
          objectFit="cover"
          className={styles.image}
        />
      </div>
    </section>
  );
};

export default Explore;

