// src/components/Card/Card.jsx
import React from 'react';
import styles from './Card.module.css';

const Card = () => {
  return (
    <div className={styles.container}>
      <div className={styles.imagePlaceholder}></div>
      <div className={styles.content}>
        <h2 className={styles.title}>Premium Card</h2>
        <p className={styles.description}>
          This is a beautiful card designed using CSS Modules. Notice how the classes are scoped perfectly to avoid CSS conflicts!
        </p>
      </div>
    </div>
  );
};

export default Card;
