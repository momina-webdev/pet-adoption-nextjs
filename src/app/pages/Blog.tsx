'use client';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Image from 'next/image';
import styles from '../styles/Blog.module.css';

const blogApiUrl = 'https://6794917daad755a134e9cecb.mockapi.io/blog-list';

const Blog: React.FC = () => {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await axios.get(blogApiUrl);
        setBlogs(response.data);
      } catch (error) {
        console.error('Error fetching blog data:', error);
      }
    };

    fetchBlogs();
  }, []);

  useEffect(() => {
    if (blogs.length > 3) {
      const timer = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % blogs.length);
        setIsTransitioning(true);
      }, 3000);

      return () => clearInterval(timer);
    }
  }, [blogs.length]);

  const handleTransitionEnd = () => {
    if (currentIndex === blogs.length) {
      setIsTransitioning(false);
      setCurrentIndex(0);
    }
  };

  return (
    <div className={styles.blogContainer}>
      <h2 className={styles.heading}>from our blog.</h2>
      <div className={styles.slider}>
        {blogs.length > 3 && (
          <button
            className={styles.arrowLeft}
            onClick={() =>
              setCurrentIndex((prev) =>
                prev === 0 ? blogs.length - 1 : prev - 1
              )
            }
          >
            &#8249;
          </button>
        )}
        <div
          className={styles.slidesWrapper}
          style={{
            transform: `translateX(${-currentIndex * 390}px)`,
            transition: isTransitioning ? 'transform 0.3s ease-in-out' : 'none',
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {blogs.map((blog, index) => (
            <div key={index} className={styles.slide}>
              <div className={styles.imageWrapper}>
                <Image
                  src={blog.image}
                  alt={blog.title}
                  width={390}
                  height={270}
                  className={styles.image}
                />
              </div>
              <div className={styles.details}>
                <div className={styles.date}>{blog.date}</div>
                <p className={styles.news}>NEWS</p>
                <h3 className={styles.title}>{blog.title}</h3>
                <p className={styles.description}>{blog.description}</p>
              </div>
            </div>
          ))}
        </div>
        {blogs.length > 3 && (
          <button
            className={styles.arrowRight}
            onClick={() => setCurrentIndex((prev) => (prev + 1) % blogs.length)}
          >
            &#8250;
          </button>
        )}
      </div>
    </div>
  );
};

export default Blog;

