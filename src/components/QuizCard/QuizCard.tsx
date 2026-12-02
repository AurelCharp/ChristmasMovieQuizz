import type { MovieItem } from '../../types/movie';
import { HallmarkCard } from '../HallmarkCard/HallmarkCard';
import { ParodySeal } from '../ParodySeal/ParodySeal';
import { QuestionView } from '../QuestionView/QuestionView';
import { RevealView } from '../RevealView/RevealView';
import styles from './QuizCard.module.css';

interface QuizCardProps {
  movie: MovieItem;
  userAnswer: boolean | null;
  isLast: boolean;
  onAnswer: (guessedExists: boolean) => void;
  onNext: () => void;
}

const QUESTION_STICKERS = [
  '☕ Certifié 100% Chocolat Chaud',
  '🌲 Tourné sous fausse neige',
  '🧣 Chemise à carreaux incluse',
  '📺 Diffusion 14h sous plaid',
  '✨ Magie de Noël garantie',
];

export function QuizCard({
  movie,
  userAnswer,
  isLast,
  onAnswer,
  onNext,
}: QuizCardProps) {
  const isRevealed = userAnswer !== null;
  const isCorrect = isRevealed && userAnswer === movie.exists;

  const stickerIndex =
    movie.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) %
    QUESTION_STICKERS.length;

  const cornerBadge = !isRevealed ? (
    <ParodySeal>{QUESTION_STICKERS[stickerIndex]}</ParodySeal>
  ) : movie.badge ? (
    <ParodySeal>
      {movie.exists ? '✨ ' : '❄️ '}
      {movie.badge}
    </ParodySeal>
  ) : undefined;

  return (
    <div className={styles.wrapper}>
      <HallmarkCard
        key={`${movie.id}-${isRevealed ? 'reveal' : 'ask'}`}
        ariaLabel={isRevealed ? 'Révélation du film' : 'Question du quiz'}
        cornerBadge={cornerBadge}
      >
        {!isRevealed ? (
          <QuestionView title={movie.title} onAnswer={onAnswer} />
        ) : (
          <RevealView
            movie={movie}
            isCorrect={isCorrect}
            isLast={isLast}
            onNext={onNext}
          />
        )}
      </HallmarkCard>
    </div>
  );
}
