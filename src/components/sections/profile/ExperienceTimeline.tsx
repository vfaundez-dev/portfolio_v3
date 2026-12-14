import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react"

import {
  formatExperiencePeriod,
  type Experience,
} from "@/data/experience"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { TerminalHeader } from "./TerminalHeader"
import styles from "./experience-timeline.module.css"

interface ExperienceTimelineProps {
  experiences: Experience[]
}

const STEP_MS = 3800

function PauseIcon() {
  return (
    <svg
      data-icon="pause"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M9 5v14M15 5v14" />
    </svg>
  )
}

function PlayIcon() {
  return (
    <svg
      data-icon="play"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M7 4v16l13 -8z" />
    </svg>
  )
}

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

export function ExperienceTimeline({ experiences }: ExperienceTimelineProps) {
  // Data is newest first: the first entry renders on the left and the last on
  // the right. It starts on the most recent entry; every tick then moves one
  // step to the left, wrapping from the first entry to the last one.
  const timeline = experiences
  const reducedMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [cycle, setCycle] = useState(0)
  const [isHidden, setIsHidden] = useState(false)
  const trackRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLSpanElement>(null)
  const fillRef = useRef<HTMLSpanElement>(null)
  const dotRefs = useRef<Array<HTMLButtonElement | null>>([])

  const active = timeline[activeIndex] ?? timeline[0]

  const syncFill = useCallback(() => {
    const track = trackRef.current
    const dots = dotRefs.current.slice(0, timeline.length)
    const line = lineRef.current
    const fill = fillRef.current

    if (!track || !line || !fill || dots.length === 0) return

    const firstDot = dots[0]
    if (!firstDot) return

    const base = track.getBoundingClientRect()
    const centers = dots.map((dot) => {
      if (!dot) return 0

      const rect = dot.getBoundingClientRect()
      return rect.left + rect.width / 2 - base.left
    })
    const firstRect = firstDot.getBoundingClientRect()
    const y = firstRect.top + firstRect.height / 2 - base.top
    const last = centers.length - 1
    const current = centers[activeIndex] ?? centers[last]

    line.style.top = `${y - 1}px`
    line.style.left = `${centers[0]}px`
    line.style.width = `${centers[last] - centers[0]}px`

    fill.style.top = `${y - 1}px`
    fill.style.left = `${current}px`
    fill.style.width = `${centers[last] - current}px`
  }, [activeIndex, timeline.length])

  useLayoutEffect(() => {
    syncFill()
  }, [syncFill])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const observer = new ResizeObserver(syncFill)
    observer.observe(track)

    return () => observer.disconnect()
  }, [syncFill])

  useEffect(() => {
    if (!document.fonts?.ready) return

    void document.fonts.ready.then(syncFill)
  }, [syncFill])

  useEffect(() => {
    const sync = () => setIsHidden(document.hidden)

    sync()
    document.addEventListener("visibilitychange", sync)
    return () => document.removeEventListener("visibilitychange", sync)
  }, [])

  useEffect(() => {
    if (reducedMotion || paused || isHidden || timeline.length < 2) return

    const timer = window.setInterval(() => {
      setActiveIndex(
        (current) => (current - 1 + timeline.length) % timeline.length,
      )
    }, STEP_MS)

    return () => window.clearInterval(timer)
  }, [cycle, isHidden, paused, reducedMotion, timeline.length])

  if (!active) return null

  const path = `vfh@dev: ~/experiencia/${slugify(active.role)}`

  const select = (index: number) => {
    setActiveIndex(index)
    setCycle((current) => current + 1)
  }

  return (
    <div className={styles.timeline}>
      <div className={styles.toolbar}>
        <button
          className={styles.pause}
          type="button"
          aria-pressed={paused}
          aria-label={
            paused
              ? "Reanudar rotación automática"
              : "Pausar rotación automática"
          }
          onClick={() => setPaused((current) => !current)}
        >
          {paused ? <PlayIcon /> : <PauseIcon />}
          <span>{paused ? "seguir rotación" : "pausar rotación"}</span>
        </button>
        <span className={styles.hint}>
          Haz clic en un punto para saltar a ese hito.
        </span>
      </div>

      <div className={styles.scroll}>
        <div className={styles.track} ref={trackRef}>
          <span className={styles.line} ref={lineRef} aria-hidden="true" />
          <span className={styles.fill} ref={fillRef} aria-hidden="true" />
          <ol
            className={styles.steps}
            aria-label="Hitos de experiencia"
          >
            {timeline.map((experience, index) => {
              const isActive = index === activeIndex
              const itemPeriod = formatExperiencePeriod(experience.period)

              return (
                <li
                  className={[
                    styles.step,
                    isActive ? styles.active : "",
                    index === 0 ? styles.latest : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  key={experience.id}
                >
                  <div className={styles.label}>
                    <span className={styles.role}>{experience.role}</span>
                    <span className={styles.period}>{itemPeriod}</span>
                  </div>
                  <button
                    className={styles.dot}
                    type="button"
                    aria-label={`Ver ${experience.role}, ${itemPeriod}`}
                    aria-current={isActive ? "step" : undefined}
                    onClick={() => select(index)}
                    ref={(node) => {
                      dotRefs.current[index] = node
                    }}
                  />
                </li>
              )
            })}
          </ol>
        </div>
      </div>

      <div className={styles.window}>
        <TerminalHeader path={path} />

        {/* Every entry shares one grid cell, so the panel always reserves the
            height of the tallest one and rotating entries never moves the
            page. Inactive entries are hidden from sight and from assistive
            technologies. */}
        <div className={styles.panel} aria-live="polite" aria-atomic="true">
          {timeline.map((experience, index) => {
            const isActive = index === activeIndex

            return (
              <div
                className={[
                  styles.panelContent,
                  isActive ? styles.panelContentActive : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                key={experience.id}
                aria-hidden={isActive ? undefined : true}
              >
                <h3 className={styles.jobTitle}>{experience.role}</h3>
                <div className={styles.meta}>
                  <b>{experience.organization ?? "Proyectos personales"}</b>
                  <span>
                    <span className={styles.sep} aria-hidden="true">
                      |
                    </span>
                    {formatExperiencePeriod(experience.period)}
                  </span>
                </div>
                <p className={styles.description}>{experience.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
