import { useEffect, useState } from "react"

import { Spinner } from "@/components/ui/spinner"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import styles from "./role-module.module.css"

const ROLES = [
  "Soporte IT",
  "Desarrollador Fullstack",
  "Automatizador RPA",
] as const

const ROTATION_MS = 1500

/**
 * Approved roles module: BIOS-style inverse selection with a dashed frame,
 * `roles.conf` legend and a decorative Braille activity indicator.
 *
 * The rotation is local to this component. It stops under reduced motion and
 * is cleared on unmount, so StrictMode does not leave a duplicate timer.
 */
export function RoleModule() {
  const reducedMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (reducedMotion) return

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % ROLES.length)
    }, ROTATION_MS)

    return () => window.clearInterval(timer)
  }, [reducedMotion])

  return (
    <div className={styles.module} role="group" aria-label="Roles profesionales">
      <div className={styles.frame}>
        <span className={styles.legend}>roles.conf</span>

        <div className={styles.row}>
          <ul className={styles.list}>
            {ROLES.map((role, index) => {
              const active = index === activeIndex

              return (
                <li
                  key={role}
                  className={[styles.role, active ? styles.active : ""]
                    .filter(Boolean)
                    .join(" ")}
                  aria-current={active ? "true" : undefined}
                >
                  {index > 0 ? (
                    <span className={styles.sep} aria-hidden="true">
                      |
                    </span>
                  ) : null}

                  <span className={styles.label}>
                    <span className={styles.labelText}>{role}</span>
                    <span className={styles.crt} aria-hidden="true" />
                  </span>
                </li>
              )
            })}
          </ul>

          <span className={styles.status} aria-hidden="true">
            <Spinner size={15} className={styles.spinnerGlow} />
            <span className={styles.counter}>
              {ROLES.length}/{ROLES.length}
            </span>
          </span>
        </div>
      </div>
    </div>
  )
}
