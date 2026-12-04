import type { MovieItem } from '../../types/movie';
import { Button } from '../Button/Button';
import { PosterImage } from '../PosterImage/PosterImage';
import styles from './RevealView.module.css';

interface RevealViewProps {
  movie: MovieItem;
  isCorrect: boolean;
  isLast: boolean;
  onNext: () => void;
}

export function RevealView({
  movie,
  isCorrect,
  isLast,
  onNext,
}: RevealViewProps) {
  return (
    <div className={styles.stage}>
      <div
        className={`${styles.banner} ${
          isCorrect ? styles.bannerCorrect : styles.bannerWrong
        }`}
        role="status"
      >
        <span className={styles.verdictText}>
          <span aria-hidden="true">{isCorrect ? '🎉' : '❄️'}</span>
          {isCorrect
            ? 'Bonne réponse !'
            : 'Mauvaise réponse !'}
        </span>
        <span
          className={`${styles.stamp} ${
            movie.exists ? styles.stampReal : styles.stampFake
          }`}
        >
          {movie.exists ? 'Vrai téléfilm' : 'Pure invention'}
        </span>
      </div>

      <h2 className={styles.title}>{`«\u00A0${movie.title}\u00A0»`}</h2>

      {movie.exists ? (
        <div className={styles.mediaGrid}>
          <PosterImage key={movie.poster} poster={movie.poster} title={movie.title} />
          <div className={styles.synopsisPanel}>
            <p className={styles.synopsisLabel}>Synopsis officiel</p>
            <p className={styles.synopsisText}>{movie.synopsis}</p>
          </div>
        </div>
      ) : movie.poster ? (
        <div className={styles.mediaGrid}>
          <PosterImage key={movie.poster} poster={movie.poster} title={movie.title} />
          <div className={styles.fakeNoteBox}>
            <p className={styles.fakeNoteText}>{movie.funnyNote}</p>
          </div>
        </div>
      ) : (
        <div className={styles.fakeNoteBox}>
          <p className={styles.fakeNoteText}>{movie.funnyNote}</p>
        </div>
      )}

      <Button variant="gold" fullWidth onClick={onNext}>
        {isLast ? 'Voir mon résultat final' : 'Film suivant →'}
      </Button>
    </div>
  );
}
