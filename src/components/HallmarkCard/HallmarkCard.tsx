import type { ReactNode } from 'react';
import styles from './HallmarkCard.module.css';

interface HallmarkCardProps {
  children: ReactNode;
  cornerBadge?: ReactNode;
  wide?: boolean;
  ariaLabel?: string;
}

export function HallmarkCard({
  children,
  cornerBadge,
  wide = false,
  ariaLabel,
}: HallmarkCardProps) {
  return (
    <section
      className={`${styles.card} ${wide ? styles.wide : ''}`}
      aria-label={ariaLabel}
    >
      <span className={`${styles.ornament} ${styles.tl}`} aria-hidden="true">❄</span>
      {!cornerBadge && (
        <span className={`${styles.ornament} ${styles.tr}`} aria-hidden="true">❄</span>
      )}
      <span className={`${styles.ornament} ${styles.bl}`} aria-hidden="true">❄</span>
      <span className={`${styles.ornament} ${styles.br}`} aria-hidden="true">❄</span>
      {cornerBadge && <div className={styles.cornerBadge}>{cornerBadge}</div>}
      {children}
    </section>
  );
}
