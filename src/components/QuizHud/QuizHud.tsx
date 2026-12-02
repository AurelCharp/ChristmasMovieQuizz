import styles from './QuizHud.module.css';

interface QuizHudProps {
  currentStep: number;
  totalSteps: number;
  score: number;
  progressPercent: number;
}

export function QuizHud({
  currentStep,
  totalSteps,
  score,
  progressPercent,
}: QuizHudProps) {
  return (
    <div className={styles.hud} aria-label="Progression du quiz">
      <div className={styles.row}>
        <span className={styles.badge}>
          🎬 Film {currentStep} / {totalSteps}
        </span>
        <span className={styles.badge}>⭐ Score : {score}</span>
      </div>
      <div
        className={styles.track}
        role="progressbar"
        aria-valuenow={currentStep}
        aria-valuemin={1}
        aria-valuemax={totalSteps}
      >
        <div
          className={styles.fill}
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  );
}
