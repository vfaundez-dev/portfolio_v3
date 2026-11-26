import { useEffect, useState, type ReactNode } from "react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"

import styles from "./terminal.module.css"

/** Sequence timings and progress milestones from the approved Hero. */
const STEPS: ReadonlyArray<{ delay: number; progress?: number }> = [
  { delay: 300 },
  { delay: 550 },
  { delay: 650 },
  { delay: 700, progress: 0 },
  { delay: 900 },
  { delay: 1050, progress: 20 },
  { delay: 1250, progress: 40 },
  { delay: 1450, progress: 60 },
  { delay: 1650, progress: 80 },
  { delay: 1850, progress: 100 },
  { delay: 2450 },
  { delay: 2650 },
  { delay: 2850 },
  { delay: 3100 },
]

interface TerminalLineProps {
  children: ReactNode
  on: boolean
  className?: string
}

function TerminalLine({ children, on, className }: TerminalLineProps) {
  return (
    <div
      className={[styles.line, className, on ? styles.on : ""]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  )
}

/**
 * Visual terminal from the approved Hero.
 *
 * The sequence is decorative. Timers are cleared on unmount and the terminal
 * renders fully when reduced motion is enabled.
 */
export function Terminal() {
  const reducedMotion = useReducedMotion()
  const [visibleCount, setVisibleCount] = useState(() =>
    reducedMotion ? STEPS.length : 0,
  )
  const [progress, setProgress] = useState(() => (reducedMotion ? 100 : 0))

  useEffect(() => {
    if (reducedMotion) {
      setVisibleCount(STEPS.length)
      setProgress(100)
      return
    }

    setVisibleCount(0)
    setProgress(0)

    const timers = STEPS.map((step, order) =>
      window.setTimeout(() => {
        setVisibleCount(order + 1)
        if (step.progress !== undefined) setProgress(step.progress)
      }, step.delay),
    )

    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [reducedMotion])

  const isOn = (order: number) => order < visibleCount

  return (
    <figure
      className={styles.terminal}
      aria-label="Terminal de instalación simulada del portfolio"
    >
      <figcaption className={styles.bar}>
        <span className={styles.app} aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M8 9l3 3l-3 3" />
            <path d="M13 15l3 0" />
            <path d="M3 6a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2l0 -12" />
          </svg>
        </span>

        <span className={styles.title}>vfh@dev: ~/portfolio</span>

        <span className={styles.controls} aria-hidden="true">
          <span className={`${styles.control} ${styles.controlMin}`}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M5 12l14 0" />
            </svg>
          </span>
          <span className={`${styles.control} ${styles.controlMax}`}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14" />
            </svg>
          </span>
          <span className={`${styles.control} ${styles.controlClose}`}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M18 6l-12 12" />
              <path d="M6 6l12 12" />
            </svg>
          </span>
        </span>
      </figcaption>

      <div className={styles.screen}>
        <TerminalLine on={isOn(0)}>
          <span className={styles.user}>vfh@dev</span>
          <span className={styles.sym}>:</span>
          <span className={styles.path}>~/portfolio</span>
          <span className={styles.sym}>$</span>{" "}
          <span className={styles.cmd}>pnpm install</span>
        </TerminalLine>

        <div className={styles.gap} />

        <TerminalLine on={isOn(1)} className={styles.dim}>
          Packages: +5
        </TerminalLine>
        <TerminalLine on={isOn(2)} className={styles.dim}>
          Progress: resolved 5, reused 5, added 5, done
        </TerminalLine>

        <div
          className={[styles.progress, isOn(3) ? styles.on : ""]
            .filter(Boolean)
            .join(" ")}
        >
          <div className={styles.track}>
            <div className={styles.fill} style={{ width: `${progress}%` }} />
          </div>
          <span className={styles.pct}>{progress}%</span>
        </div>

        <div className={styles.gap} />

        <TerminalLine on={isOn(4)} className={styles.dim}>
          dependencies:
        </TerminalLine>
        <TerminalLine on={isOn(5)} className={styles.add}>
          + hero@1.0.0
        </TerminalLine>
        <TerminalLine on={isOn(6)} className={styles.add}>
          + profile@1.0.0
        </TerminalLine>
        <TerminalLine on={isOn(7)} className={styles.add}>
          + projects@1.0.0
        </TerminalLine>
        <TerminalLine on={isOn(8)} className={styles.add}>
          + skills@1.0.0
        </TerminalLine>
        <TerminalLine on={isOn(9)} className={styles.add}>
          + contact@1.0.0
        </TerminalLine>

        <div className={styles.gap} />

        <TerminalLine on={isOn(10)} className={styles.dim}>
          Done in 1.82s
        </TerminalLine>
        <TerminalLine on={isOn(11)} className={styles.ok}>
          ✔ Installation completed successfully
        </TerminalLine>
        <TerminalLine on={isOn(12)} className={styles.ok}>
          ✔ Portfolio ready to launch
        </TerminalLine>

        <div className={styles.gap} />

        <TerminalLine on={isOn(13)}>
          <span className={styles.user}>vfh@dev</span>
          <span className={styles.sym}>:</span>
          <span className={styles.path}>~/portfolio</span>
          <span className={styles.sym}>$</span>{" "}
          <span className={styles.cursor} aria-hidden="true" />
        </TerminalLine>
      </div>
    </figure>
  )
}
