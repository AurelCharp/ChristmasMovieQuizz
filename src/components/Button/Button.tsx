import type { ReactNode } from 'react';
import styles from './Button.module.css';

type ButtonVariant = 'gold' | 'exists' | 'fake';

interface ButtonProps {
  variant: ButtonVariant;
  fullWidth?: boolean;
  onClick: () => void;
  children: ReactNode;
}

export function Button({
  variant,
  fullWidth = false,
  onClick,
  children,
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`${styles.button} ${styles[variant]} ${fullWidth ? styles.fullWidth : ''}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
