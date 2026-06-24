import { useEffect, useState, type CSSProperties } from 'react'

interface AnimatedHeadingProps {
  /** Text to animate. Use \n for line breaks. */
  text: string
  className?: string
  style?: CSSProperties
  /** Initial delay before the whole animation starts, in milliseconds. */
  initialDelay?: number
  /** Per-character stagger delay, in milliseconds. */
  charDelay?: number
  /** Per-character transition duration, in milliseconds. */
  duration?: number
}

export default function AnimatedHeading({
  text,
  className = '',
  style,
  initialDelay = 200,
  charDelay = 30,
  duration = 500,
}: AnimatedHeadingProps) {
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setAnimate(true), initialDelay)
    return () => clearTimeout(timer)
  }, [initialDelay])

  const lines = text.split('\n')

  return (
    <h1 className={className} style={style}>
      {lines.map((line, lineIndex) => {
        const lineLength = line.length
        return (
          <span key={lineIndex} className="block">
            {line.split('').map((char, charIndex) => {
              const delay =
                lineIndex * lineLength * charDelay + charIndex * charDelay
              return (
                <span
                  key={charIndex}
                  style={{
                    display: 'inline-block',
                    opacity: animate ? 1 : 0,
                    transform: animate
                      ? 'translateX(0)'
                      : 'translateX(-18px)',
                    transition: `opacity ${duration}ms ease, transform ${duration}ms ease`,
                    transitionDelay: `${delay}ms`,
                  }}
                >
                  {char === ' ' ? ' ' : char}
                </span>
              )
            })}
          </span>
        )
      })}
    </h1>
  )
}
