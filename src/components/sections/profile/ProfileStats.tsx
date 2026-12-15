import { useEffect, useRef, useState } from "react"

import type { ProfileStat, ProfileStatTone } from "@/data/profile"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import styles from "./profile-stats.module.css"

interface ProfileStatsProps {
  stats: ProfileStat[]
}

const toneClass: Record<ProfileStatTone, string> = {
  brand: styles.toneBrand,
  highlight: styles.toneHighlight,
  success: styles.toneSuccess,
  warning: styles.toneWarning,
}

function parseStatValue(value: string) {
  const match = value.match(/^(\D*)(\d+)(.*)$/)

  if (!match) return null

  return {
    prefix: match[1],
    target: Number(match[2]),
    suffix: match[3],
  }
}

function initialDisplay(value: string) {
  const parsed = parseStatValue(value)

  return parsed ? `${parsed.prefix}0${parsed.suffix}` : value
}

export function ProfileStats({ stats }: ProfileStatsProps) {
  const reducedMotion = useReducedMotion()
  const statusRef = useRef<HTMLDivElement>(null)
  /* El primer render debe coincidir con el del servidor: arranca con los
     valores reales. En la primera aparición se conservan tal cual (sin salto
     a cero); al salir del viewport se reinician a `initialDisplay`, así que
     las siguientes entradas vuelven a animarse desde cero. */
  const [display, setDisplay] = useState<string[]>(() =>
    stats.map((stat) => stat.value),
  )

  useEffect(() => {
    if (reducedMotion) {
      setDisplay(stats.map((stat) => stat.value))
      return
    }

    const element = statusRef.current
    if (!element) return

    let frame = 0
    let armed = true
    /* `shown`: los valores en pantalla son los finales (reales o animados) y
       hay que reiniciarlos al salir. `appeared`: ya hubo una primera
       aparición, que no se anima porque los valores reales ya están visibles. */
    let shown = false
    let appeared = false

    const stop = () => {
      if (frame === 0) return

      window.cancelAnimationFrame(frame)
      frame = 0
    }

    const animate = () => {
      stop()

      const parsed = stats.map((stat) => parseStatValue(stat.value))
      const start = performance.now()
      const duration = 1200

      setDisplay(stats.map((stat) => initialDisplay(stat.value)))
      shown = true

      const step = (now: number) => {
        const progress = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)

        setDisplay(
          stats.map((stat, index) => {
            const value = parsed[index]
            return value
              ? `${value.prefix}${Math.round(value.target * eased)}${value.suffix}`
              : stat.value
          }),
        )

        if (progress < 1) {
          frame = window.requestAnimationFrame(step)
        } else {
          frame = 0
        }
      }

      frame = window.requestAnimationFrame(step)
    }

    const reset = () => {
      stop()

      if (!shown) return

      setDisplay(stats.map((stat) => initialDisplay(stat.value)))
      shown = false
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            armed = true
            reset()
            return
          }

          if (!armed || entry.intersectionRatio < 0.4) return

          armed = false

          if (!appeared) {
            appeared = true
            shown = true
            return
          }

          animate()
        })
      },
      { threshold: [0, 0.4] },
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
      stop()
    }
  }, [reducedMotion, stats])

  return (
    <div className={styles.stats}>
      <div className={styles.status} ref={statusRef}>
        {stats.map((stat, index) => (
          <div
            className={[styles.segment, toneClass[stat.tone]]
              .filter(Boolean)
              .join(" ")}
            key={stat.id}
          >
            <span className={styles.label}>{stat.label}</span>
            <span className={styles.value}>{display[index]}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
