'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from '../styles/Adds.module.css';
import bgimg from '../assets/food.webp';

const Adds: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  const calculateTimeLeft = () => {
    const targetDate = new Date('2025-12-31T00:00:00');
    const currentDate = new Date();
    const difference = targetDate.getTime() - currentDate.getTime();

    if (difference > 0) {
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / (1000 * 60)) % 60);
      const seconds = Math.floor((difference / 1000) % 60);
      return { days, hours, minutes, seconds };
    }

    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  };

  useEffect(() => {
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!timeLeft) {
    return null;
  }

  return (
    <div className={styles.addContainer}>
      <div className={styles.content}>
        <p className={styles.subheading}>NATURE DEAL OF THE DAY</p>
        <h2 className={styles.heading}>Buy now to get the best price</h2>
        <div className={styles.timer}>
          <div className={styles.timerBox}>
            <h3>{timeLeft.days}</h3>
            <p>Days</p>
          </div>
          <div className={styles.timerBox}>
            <h3>{timeLeft.hours}</h3>
            <p>Hours</p>
          </div>
          <div className={styles.timerBox}>
            <h3>{timeLeft.minutes}</h3>
            <p>Mins</p>
          </div>
          <div className={styles.timerBox}>
            <h3>{timeLeft.seconds}</h3>
            <p>Sec</p>
          </div>
        </div>
      </div>
      <div className={styles.imageWrapper}>
        <Image
          src={bgimg.src}
          alt="Dog and Cat"
          layout="fill"
          objectFit="cover"
          className={styles.backgroundImage}
          priority
        />
      </div>
    </div>
  );
};

export default Adds;

