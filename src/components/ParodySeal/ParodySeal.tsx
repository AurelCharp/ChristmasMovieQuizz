import type { ReactNode } from 'react';
import styles from './ParodySeal.module.css';

interface ParodySealProps {
  children: ReactNode;
}

export function ParodySeal({ children }: ParodySealProps) {
  return <span className={styles.seal}>{children}</span>;
}
