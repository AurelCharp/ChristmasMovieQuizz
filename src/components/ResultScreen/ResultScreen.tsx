import { Button } from '../Button/Button';
import { HallmarkCard } from '../HallmarkCard/HallmarkCard';
import { ParodySeal } from '../ParodySeal/ParodySeal';
import styles from './ResultScreen.module.css';

interface ResultScreenProps {
  score: number;
  total: number;
  onReturnHome: () => void;
}

interface ViewerRank {
  trophy: string;
  seal: string;
  title: string;
  description: string;
}

function getViewerRank(ratio: number): ViewerRank {
  if (ratio >= 0.9) {
    return {
      trophy: '👑',
      seal: 'Palme d’Or du Plaid & Chocolat Chaud',
      title: 'PDG de Hallmark Channel',
      description:
        'Incroyable ! Vous connaissez les téléfilms de Noël mieux que les scénaristes de M6 et TF1 réunis. Une place vous attend à Cristal Falls pour juger le concours de biscuits.',
    };
  }
  if (ratio >= 0.7) {
    return {
      trophy: '🎬',
      seal: 'Certifié 100% Bûcheron en chemise à carreaux',
      title: 'Scénariste en chef chez M6',
      description:
        'Impressionnant ! Vous repérez une principauté imaginaire et un milliardaire de Noël à trois kilomètres. Encore un petit effort et vous signez la grille de décembre prochain.',
    };
  }
  if (ratio >= 0.5) {
    return {
      trophy: '☕',
      seal: 'Habitué des après-midi sous plaid',
      title: 'Spectateur du dimanche à 14h',
      description:
        'Honorable ! Vous avez le radar à clichés bien calibré, même si quelques titres improbables (et des milliardaires insaisissables) ont réussi à vous semer dans la tempête de neige.',
    };
  }
  if (ratio >= 0.3) {
    return {
      trophy: '🧤',
      seal: 'Citadin fraîchement débarqué au village',
      title: 'Stagiaire au Marché de Noël',
      description:
        'Vous avez encore gardé un pied à New York ! Il va falloir quelques après-midi de rattrapage avec un chocolat chaud et un plaid pour maîtriser l’art subtil du téléfilm de Noël.',
    };
  }
  return {
    trophy: '🧌',
    seal: 'Allergique aux guirlandes',
    title: 'Le Grinch du 7e Art',
    description:
      'Clairement, vous n’allumez jamais la télé à 14h en décembre ! Mais avouez que « Une styliste à Noël chez les Alpagas » mérite quand même le détour.',
  };
}

export function ResultScreen({ score, total, onReturnHome }: ResultScreenProps) {
  const ratio = total > 0 ? score / total : 0;
  const percentage = Math.round(ratio * 100);
  const rank = getViewerRank(ratio);

  return (
    <HallmarkCard
      ariaLabel="Résultat final"
      cornerBadge={<ParodySeal>✨ {rank.seal}</ParodySeal>}
    >
      <div className={styles.stage}>
        <div className={styles.trophy} aria-hidden="true">
          {rank.trophy}
        </div>

        <div className={styles.scoreRing}>
          <span className={styles.scoreNumber}>
            {score} / {total}
          </span>
          <span className={styles.scoreSub}>{percentage}% de bonnes réponses</span>
        </div>

        <h2 className={styles.rankTitle}>{rank.title}</h2>
        <p className={styles.rankDesc}>{rank.description}</p>

        <div className={styles.ctaWrap}>
          <Button variant="gold" fullWidth onClick={onReturnHome}>
            Retour à l’accueil
          </Button>
        </div>
      </div>
    </HallmarkCard>
  );
}
