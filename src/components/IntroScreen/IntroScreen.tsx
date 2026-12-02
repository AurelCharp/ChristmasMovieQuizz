import { Button } from '../Button/Button';
import { HallmarkCard } from '../HallmarkCard/HallmarkCard';
import { ParodySeal } from '../ParodySeal/ParodySeal';
import styles from './IntroScreen.module.css';

interface IntroScreenProps {
  totalMovies: number;
  onStart: () => void;
}

export function IntroScreen({ totalMovies, onStart }: IntroScreenProps) {
  return (
    <HallmarkCard
      wide
      ariaLabel="Présentation du jeu"
      cornerBadge={<ParodySeal>☕ Certifié 100% Chocolat Chaud</ParodySeal>}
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

        <p className={styles.pitch}>
          Vous l’avez déjà vu? C’est fort probable ! Êtes-vous prêts à tester vos connaissances en
          matière de téléfilms de Noël ?
          <br />
          C’est parti pour un petit jeu de Vrai ou Faux !
          <br />
          <br />
          Un titre apparaît et vous devez déterminer si ce téléfilm existe réellement ou s’il est
          sorti tout droit de notre imagination pour vous amuser !
        </p>

        <div className={styles.meta}>
          <span className={styles.pill}>🎄 {totalMovies} titres à démêler</span>
          <span className={styles.pill}>📺 Attention, spoiler !</span>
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
