import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.eyebrow}>
        <span aria-hidden="true">🎄</span>
        Édition Spéciale Téléfilm de 14h
        <span aria-hidden="true">🎄</span>
      </div>
      <h1 className={styles.brandTitle}>Le Vrai Faux des Téléfilms de Noël</h1>
    </header>
  );
}
