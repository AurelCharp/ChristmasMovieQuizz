import { useState } from 'react';
import moviesData from './data/movies.json';
import type { MovieItem } from './types/movie';
import { Snowfall } from './components/Snowfall/Snowfall';
import { Header } from './components/Header/Header';
import { QuizHud } from './components/QuizHud/QuizHud';
import { IntroScreen } from './components/IntroScreen/IntroScreen';
import { QuizCard } from './components/QuizCard/QuizCard';
import { ResultScreen } from './components/ResultScreen/ResultScreen';
import styles from './App.module.css';

type GamePhase = 'intro' | 'playing' | 'result';

// L'ordre du fichier JSON est volontairement conservé tel quel (running gag « milliardaire »).
const MOVIES: MovieItem[] = moviesData as MovieItem[];

function App() {
  const [phase, setPhase] = useState<GamePhase>('intro');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [userAnswer, setUserAnswer] = useState<boolean | null>(null);

  const totalMovies = MOVIES.length;
  const currentMovie = MOVIES[currentIndex];

  const resetProgress = () => {
    setCurrentIndex(0);
    setScore(0);
    setUserAnswer(null);
  };

  const handleStart = () => {
    resetProgress();
    setPhase('playing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReturnHome = () => {
    resetProgress();
    setPhase('intro');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnswer = (guessedExists: boolean) => {
    if (userAnswer !== null || !currentMovie) return;
    setUserAnswer(guessedExists);
    if (guessedExists === currentMovie.exists) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= totalMovies) {
      setPhase('result');
    } else {
      setCurrentIndex((prev) => prev + 1);
      setUserAnswer(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const progressPercent =
    totalMovies > 0
      ? ((currentIndex + (userAnswer !== null ? 1 : 0)) / totalMovies) * 100
      : 0;

  return (
    <div className={styles.shell}>
      <Snowfall />
      <Header />

      {phase === 'playing' && currentMovie && (
        <QuizHud
          currentStep={currentIndex + 1}
          totalSteps={totalMovies}
          score={score}
          progressPercent={progressPercent}
        />
      )}

      <main className={styles.main}>
        {phase === 'intro' && (
          <IntroScreen totalMovies={totalMovies} onStart={handleStart} />
        )}

        {phase === 'playing' && currentMovie && (
          <QuizCard
            movie={currentMovie}
            userAnswer={userAnswer}
            isLast={currentIndex + 1 >= totalMovies}
            onAnswer={handleAnswer}
            onNext={handleNext}
          />
        )}

        {phase === 'result' && (
          <ResultScreen
            score={score}
            total={totalMovies}
            onReturnHome={handleReturnHome}
          />
        )}
      </main>

      {phase === 'intro' && (
        <footer className={styles.footer}>
          Aucun bûcheron en chemise à carreaux n’a été maltraité durant la création de ce quiz.
        </footer>
      )}
    </div>
  );
}

export default App;
