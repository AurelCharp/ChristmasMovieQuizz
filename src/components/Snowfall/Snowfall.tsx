import type { CSSProperties } from 'react';
import styles from './Snowfall.module.css';

interface Flake {
  id: number;
  left: string;
  size: string;
  duration: string;
  delay: string;
  drift: string;
  opacity: number;
  glyph: string;
}

const FLAKES: Flake[] = [
  { id: 1, left: '4%', size: '0.85rem', duration: '13s', delay: '-2s', drift: '22px', opacity: 0.65, glyph: '❄' },
  { id: 2, left: '11%', size: '1.15rem', duration: '16s', delay: '-7s', drift: '-18px', opacity: 0.45, glyph: '❅' },
  { id: 3, left: '19%', size: '0.7rem', duration: '11s', delay: '-4s', drift: '15px', opacity: 0.7, glyph: '•' },
  { id: 4, left: '27%', size: '1rem', duration: '15s', delay: '-11s', drift: '-24px', opacity: 0.55, glyph: '❆' },
  { id: 5, left: '34%', size: '0.75rem', duration: '12s', delay: '-1s', drift: '18px', opacity: 0.6, glyph: '❄' },
  { id: 6, left: '43%', size: '1.2rem', duration: '18s', delay: '-9s', drift: '-20px', opacity: 0.4, glyph: '❅' },
  { id: 7, left: '51%', size: '0.65rem', duration: '10s', delay: '-5s', drift: '14px', opacity: 0.75, glyph: '•' },
  { id: 8, left: '59%', size: '0.95rem', duration: '14s', delay: '-12s', drift: '-16px', opacity: 0.5, glyph: '❄' },
  { id: 9, left: '67%', size: '1.1rem', duration: '17s', delay: '-3s', drift: '26px', opacity: 0.48, glyph: '❆' },
  { id: 10, left: '75%', size: '0.75rem', duration: '12s', delay: '-8s', drift: '-22px', opacity: 0.65, glyph: '•' },
  { id: 11, left: '83%', size: '1.05rem', duration: '15s', delay: '-6s', drift: '19px', opacity: 0.55, glyph: '❄' },
  { id: 12, left: '91%', size: '0.85rem', duration: '13s', delay: '-10s', drift: '-15px', opacity: 0.6, glyph: '❅' },
  { id: 13, left: '96%', size: '0.7rem', duration: '11s', delay: '-2s', drift: '-12px', opacity: 0.7, glyph: '•' },
  { id: 14, left: '23%', size: '0.8rem', duration: '14s', delay: '-13s', drift: '20px', opacity: 0.5, glyph: '❄' },
  { id: 15, left: '63%', size: '0.85rem', duration: '16s', delay: '-14s', drift: '-18px', opacity: 0.45, glyph: '❆' },
];

export function Snowfall() {
  return (
    <>
      <div className={`${styles.bokehOrb} ${styles.orb1}`} aria-hidden="true" />
      <div className={`${styles.bokehOrb} ${styles.orb2}`} aria-hidden="true" />
      <div className={`${styles.bokehOrb} ${styles.orb3}`} aria-hidden="true" />
      <div className={styles.snowLayer} aria-hidden="true">
        {FLAKES.map((flake) => (
          <span
            key={flake.id}
            className={styles.snowflake}
            style={
              {
                left: flake.left,
                fontSize: flake.size,
                animationDuration: flake.duration,
                animationDelay: flake.delay,
                opacity: flake.opacity,
                '--drift': flake.drift,
              } as CSSProperties
            }
          >
            {flake.glyph}
          </span>
        ))}
      </div>
    </>
  );
}
