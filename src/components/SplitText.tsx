import type { ReactNode } from 'react'

/** Splits each line into letters with a staggered delay; the CSS animates them in when "show" is set. */
export default function SplitText({ lines, show, as: Tag = 'h1', className = '' }: {
  lines: (string | { accent: string })[]
  show: boolean
  as?: 'h1' | 'h2'
  className?: string
}) {
  let i = 0
  const letters = (text: string) =>
    [...text].map((ch) => (
      <span key={i} style={{ transitionDelay: `${300 + i++ * 22}ms` }}>{ch === ' ' ? ' ' : ch}</span>
    ))

  const content: ReactNode[] = lines.map((line, li) => (
    <span key={li} className="split-line">
      {typeof line === 'string' ? letters(line) : <em>{letters(line.accent)}</em>}
    </span>
  ))

  return <Tag className={`split${show ? ' show' : ''} ${className}`}>{content}</Tag>
}
