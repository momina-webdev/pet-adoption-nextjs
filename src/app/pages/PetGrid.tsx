'use client';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Image from 'next/image';
import styles from '../styles/PetGrid.module.css';

const petApiUrl = 'https://6794917daad755a134e9cecb.mockapi.io/pet-list';

const PetGrid: React.FC = () => {
  const [pets, setPets] = useState<any[]>([]);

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

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>New's Pet</h2>
      <div className={styles.grid}>
        {pets.map((pet) => (
          <div key={pet.id} className={styles.card}>
            {pet.discount && <span className={styles.discount}>{pet.discount}</span>}
            <div className={styles.imageWrapper}>
              <Image
                src={pet.image}
                alt={pet.name}
                width={290}
                height={291}
                className={styles.image}
              />
            </div>
            <div className={styles.details}>
              <p className={styles.name}>{pet.name}</p>
              <div className={styles.price}>
                <span className={styles.oldPrice}>{pet.oldPrice}</span>
                <span className={styles.newPrice}>{pet.newPrice}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PetGrid;

