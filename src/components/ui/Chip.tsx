import type { ReactNode } from 'react'
import styles from './Chip.module.css'

interface ChipProps {
  children: ReactNode
  /** outline: 테두리만 / solid: 채운 바탕 / accent: 포인트 색 */
  variant?: 'outline' | 'solid' | 'accent'
  size?: 'sm' | 'md'
}

export function Chip({ children, variant = 'outline', size = 'md' }: ChipProps) {
  return <span className={`${styles.chip} ${styles[variant]} ${styles[size]}`}>{children}</span>
}
