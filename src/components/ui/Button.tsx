import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './Button.module.css'

interface BaseProps {
  children: ReactNode
  variant?: 'primary' | 'ghost'
  /** 글자 뒤에 붙는 화살표 */
  arrow?: boolean
}

type AnchorProps = BaseProps & { href: string } & Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    'className' | 'children'
  >
type NativeButtonProps = BaseProps & { href?: undefined } & Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    'className' | 'children'
  >

function Inner({ children, arrow }: Pick<BaseProps, 'children' | 'arrow'>) {
  return (
    <>
      <span className={styles.label}>{children}</span>
      {arrow && (
        <svg className={styles.arrow} viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
          <path
            d="M3 8h9M8.5 4l4 4-4 4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </>
  )
}

/** 링크(href 있음) 또는 버튼. 모양은 같다 */
export function Button(props: AnchorProps | NativeButtonProps) {
  const { children, variant = 'primary', arrow, ...rest } = props
  const className = `${styles.button} ${styles[variant]}`

  if (rest.href !== undefined) {
    return (
      <a className={className} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        <Inner arrow={arrow}>{children}</Inner>
      </a>
    )
  }
  return (
    <button type="button" className={className} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      <Inner arrow={arrow}>{children}</Inner>
    </button>
  )
}
