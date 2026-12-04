import { Button } from '../Button/Button';
import { HallmarkCard } from '../HallmarkCard/HallmarkCard';
import { ParodySeal } from '../ParodySeal/ParodySeal';
import styles from './IntroScreen.module.css';

interface IntroScreenProps {
  onStart: () => void;
}

function CornerBauble({ className, color }: { className: string; color: 'red' | 'gold' }) {
  const fillId = color === 'red' ? 'baubleRed' : 'baubleGold';
  return (
    <svg
      className={className}
      width="42"
      height="54"
      viewBox="0 0 42 54"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={fillId} cx="35%" cy="32%" r="65%">
          {color === 'red' ? (
            <>
              <stop offset="0%" stopColor="#ff6b7a" />
              <stop offset="55%" stopColor="#d1172c" />
              <stop offset="100%" stopColor="#850a18" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#fff5bd" />
              <stop offset="55%" stopColor="#e5aa32" />
              <stop offset="100%" stopColor="#9c6712" />
            </>
          )}
        </radialGradient>
      </defs>
      {/* String */}
      <line x1="21" y1="0" x2="21" y2="14" stroke="#f5d276" strokeWidth="1.8" />
      {/* Cap */}
      <rect x="16" y="13" width="10" height="5" rx="1.5" fill="#f5d276" stroke="#9d6d1f" strokeWidth="1" />
      {/* Bauble body */}
      <circle cx="21" cy="33" r="15.5" fill={`url(#${fillId})`} stroke="#ffe599" strokeWidth="1.2" />
      {/* Gloss */}
      <ellipse cx="15.5" cy="27" rx="3.2" ry="5.2" transform="rotate(-24 15.5 27)" fill="rgba(255,255,255,0.45)" />
      {/* Star accent */}
      <path
        d="M21 29.5L22.1 32.2L25 32.5L22.8 34.4L23.5 37.2L21 35.7L18.5 37.2L19.2 34.4L17 32.5L19.9 32.2L21 29.5Z"
        fill="rgba(255, 246, 200, 0.72)"
      />
    </svg>
  );
}

function CornerHolly({ className }: { className: string }) {
  return (
    <svg
      className={className}
      width="38"
      height="38"
      viewBox="0 0 38 38"
      fill="none"
      aria-hidden="true"
    >
      {/* Holly leaves */}
      <path
        d="M19 20C14 14 7 15 4 19C8 22 10 26 14 26C16 26 18 23 19 20Z"
        fill="#278c52"
        stroke="#ffe599"
        strokeWidth="1"
      />
      <path
        d="M19 20C25 14 31 15 34 19C30 22 28 26 24 26C22 26 20 23 19 20Z"
        fill="#1f7544"
        stroke="#ffe599"
        strokeWidth="1"
      />
      <path
        d="M19 19C17 12 19 7 23 4C25 8 27 11 26 15C25 17 22 18 19 19Z"
        fill="#2fa15f"
        stroke="#ffe599"
        strokeWidth="1"
      />
      {/* Berries */}
      <circle cx="19" cy="21" r="3" fill="#e01e37" stroke="#ffd88a" strokeWidth="0.8" />
      <circle cx="15.8" cy="23.5" r="2.6" fill="#c7162d" stroke="#ffd88a" strokeWidth="0.8" />
      <circle cx="22.2" cy="23.5" r="2.6" fill="#c7162d" stroke="#ffd88a" strokeWidth="0.8" />
    </svg>
  );
}

export function IntroScreen({ onStart }: IntroScreenProps) {
  return (
    <HallmarkCard
      wide
      ariaLabel="Présentation du jeu"
      cornerBadge={<ParodySeal>Certifié 100% guimauve</ParodySeal>}
    >
      <div className={styles.copy}>
        <h2 className={styles.heading}>
          <span aria-hidden="true">🎬</span> Synopsis :
        </h2>

        <p className={styles.synopsis}>
          C’est (toujours) l’histoire d’une working girl de la grande ville. Souvent installée à
          New York, à Boston, à Philadelphie ou à Chicago, elle est sur le point d’avoir une grosse
          promotion. Pour gagner l’ultime confiance de son employeur exigeant et qui ne respecte pas
          même la trêve des confiseurs, elle doit se rendre dans un autre état quelques jours avant
          Noël, loin, très loin de chez elle, en ruralité, dans le Wisconsin ou le Montana. Où tout
          autre bourgade située dans un vide culturel qui poussent ses habitants à sur-valoriser le
          festival de Noël local, le concours de décoration de biscuits ou le bal du flocon de Neige
          annuel et qui ne pourra pas avoir lieu sans son aide. Elle rencontrera un très bel homme
          adepte de chemise à carreaux, un peu bûcheron, un peu bénévole au refuge pour animaux. Il
          n’apprécie pas tellement la période des fêtes correspondant au décès de son ex-épouse qui
          l’a laissé père célibataire d’une adorable petite fille de 8 ans.
        </p>

        <p className={styles.synopsis}>
          Lors de leur rencontre par hasard, ils se taperont franchement sur les nerfs, avant d’être
          amenés à travailler ensemble pour sauver le marché de Noël du village, puis à s’apprécier
          jusqu’à tomber amoureux. La working girl de la grande ville décide alors d’abandonner son
          loft avec vue, son job dans le tertiaire très bien payé, et toute sa vie pour s’installer
          à Cristal Falls, ce charmant petit bled où elle aidera son promis sur son exploitation de
          sapins.
        </p>

        <div className={styles.pitch}>
          <CornerBauble className={`${styles.bauble} ${styles.baubleLeft}`} color="red" />
          <CornerBauble className={`${styles.bauble} ${styles.baubleRight}`} color="gold" />
          <CornerHolly className={`${styles.holly} ${styles.hollyLeft}`} />
          <CornerHolly className={`${styles.holly} ${styles.hollyRight}`} />

          <p className={styles.pitchText}>
            Vous l’avez déjà vu? C’est fort probable ! Êtes-vous prêts à tester vos connaissances en
            matière de téléfilms de Noël ?
            <br />
            <span className={styles.pitchHighlight}>
              C’est parti pour un petit jeu de Vrai ou Faux !
            </span>
          </p>
          <p className={styles.pitchText}>
            Un titre apparaît et vous devez déterminer si ce téléfilm existe réellement ou s’il est
            sorti tout droit de notre imagination pour vous amuser !
          </p>
        </div>

        <div className={styles.ctaWrap}>
          <Button variant="gold" fullWidth onClick={onStart}>
            Lancer le jeu
          </Button>
        </div>
      </div>
    </HallmarkCard>
  );
}
