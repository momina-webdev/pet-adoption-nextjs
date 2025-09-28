'use client';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Image from 'next/image';
import styles from '../styles/PetList.module.css';

const petApiUrl = 'https://6794917daad755a134e9cecb.mockapi.io/pet-list';

const PetList: React.FC = () => {
  const [pets, setPets] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);

  useEffect(() => {
    const fetchPets = async () => {
      try {
        const response = await axios.get(petApiUrl);
        setPets(response.data);
      } catch (error) {
        console.error('Error fetching pet data:', error);
      }
    };

    fetchPets();
  }, []);

  const handleTransitionEnd = () => {
   
    if (currentIndex === pets.length) {
      setIsTransitioning(false);
      setCurrentIndex(0);
    }
  };

  const handleNext = () => {
    setCurrentIndex((prev) => prev + 1);
    setIsTransitioning(true);
  };

  const handlePrev = () => {
    if (currentIndex === 0) {
      setIsTransitioning(false);
      setCurrentIndex(pets.length - 1);
      return;
    }
    setCurrentIndex((prev) => prev - 1);
    setIsTransitioning(true);
  };

  return (
    <div className={styles.sliderContainer}>
      <h2 className={styles.heading}>New Pet's</h2>
      {pets.length > 4 ? (
        <div className={styles.slider}>
          <button className={styles.arrowLeft} onClick={handlePrev}>
            &#8249;
          </button>
          <div
            className={styles.slidesWrapper}
            style={{
              transform: `translateX(${-currentIndex * 290}px)`,
              transition: isTransitioning ? 'transform 0.3s ease-in-out' : 'none',
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {pets.map((pet) => (
              <div key={pet.id} className={styles.slide}>
                <div className={styles.imageContainer}>
                  <Image
                    src={pet.image}
                    alt={pet.name}
                    layout="fill"
                    objectFit="cover"
                    className={styles.image}
                  />
                </div>
                <div className={styles.details}>
                  <h3>{pet.name}</h3>
                  <p>Old Price: {pet.oldPrice}</p>
                  <p>New Price: {pet.newPrice}</p>
                  <p>Discount: {pet.discount}</p>
                  <p>Details: {pet.details}</p>
                </div>
              </div>
            ))}
          </div>
          <button className={styles.arrowRight} onClick={handleNext}>
            &#8250;
          </button>
        </div>
      ) : (
        <div className={styles.grid}>
          {pets.map((pet) => (
            <div key={pet.id} className={styles.card}>
              <div className={styles.imageContainer}>
                <Image
                  src={pet.image}
                  alt={pet.name}
                  layout="fill"
                  objectFit="cover"
                  className={styles.image}
                />
              </div>
              <div className={styles.details}>
                <h3>{pet.name}</h3>
                <p>Old Price: {pet.oldPrice}</p>
                <p>New Price: {pet.newPrice}</p>
                <p>Discount: {pet.discount}</p>
                <p>Details: {pet.details}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PetList;
