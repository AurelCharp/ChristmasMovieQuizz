import { useState } from 'react';
import styles from './PosterImage.module.css';

interface PosterImageProps {
  poster: string;
  title: string;
}

export function PosterImage({ poster, title }: PosterImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!poster || hasError) {
    return (
      <div className={styles.frame} role="img" aria-label={`Affiche de ${title}`}>
        <div className={styles.fallback}>
          <span className={styles.fallbackIcon} aria-hidden="true">
            🎄
          </span>
          <p className={styles.fallbackTitle}>« {title} »</p>
          <span className={styles.fallbackSub}>Affiche bientôt disponible</span>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.frame}>
      <img
        className={styles.img}
        src={`/posters/${poster}`}
        alt={`Affiche du téléfilm ${title}`}
        onError={() => setHasError(true)}
      />
    </div>
  );
}
