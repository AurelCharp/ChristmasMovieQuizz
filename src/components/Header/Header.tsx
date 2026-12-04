import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.brandTitle}>Le Vrai Faux des Téléfilms de Noël</h1>
    </header>
  );
}
