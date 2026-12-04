import { Button } from '../Button/Button';
import styles from './QuestionView.module.css';

interface QuestionViewProps {
  title: string;
  onAnswer: (guessedExists: boolean) => void;
}

export function QuestionView({ title, onAnswer }: QuestionViewProps) {
  return (
    <div className={styles.stage}>
      <p className={styles.prompt}>Ce téléfilm de Noël existe-t-il vraiment ?</p>

      <div className={styles.titleBox}>
        <h2 className={styles.title}>{`«\u00A0${title}\u00A0»`}</h2>
      </div>

      <div className={styles.choiceGrid}>
        <Button variant="exists" onClick={() => onAnswer(true)}>
          Existe !
        </Button>
        <Button variant="fake" onClick={() => onAnswer(false)}>
          N’existe pas !
        </Button>
      </div>
    </div>
  );
}
