import { useEffect, useRef, type ComponentProps, type MouseEvent } from "react"

import { buttonClassName, type ButtonBaseProps } from "./button-shared"
import styles from "./button.module.css"

/** CRT click effect: 560ms animation plus a short tail before cleanup. */
const EFFECT_HOLD = 620
/** Reduced motion: keep the static ring state briefly, without animating. */
const EFFECT_HOLD_REDUCED = 180

/** Corner positions, combined with the shared `.corner` base class. */
const CORNER_CLASSES = [
  styles.cornerTl,
  styles.cornerTr,
  styles.cornerBl,
  styles.cornerBr,
]

export type ButtonProps = ComponentProps<"button"> & ButtonBaseProps

/**
 * Native `<button>` with the approved portfolio button styling.
 *
 * `type` defaults to `button`, so a button inside a form never submits it by
 * accident; pass `type="submit"` explicitly when submission is intended.
 *
 * Icon-only buttons have no visible label: provide an accessible name
 * (for example `aria-label`) so the control can be announced.
 *
 * When a destination URL is unavailable, render a disabled `Button` instead
 * of a `ButtonLink`.
 *
 * Every activation plays the approved CRT Activation + Phosphor Pulse click
 * effect. The same logic lives in `ButtonLink`, keeping both components
 * identical without adding a shared module outside this component.
 */
export function Button({
  variant,
  icon,
  iconPosition = "start",
  className,
  children,
  type = "button",
  onClick,
  ...props
}: ButtonProps) {
  const holdTimer = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (holdTimer.current !== null) {
        window.clearTimeout(holdTimer.current)
      }
    },
    [],
  )

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event)

    const element = event.currentTarget
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches

    element.classList.remove(styles.playing)
    /* Force a reflow so a repeated click restarts the animation. */
    void element.offsetWidth
    element.classList.add(styles.playing)

    if (holdTimer.current !== null) {
      window.clearTimeout(holdTimer.current)
    }

    holdTimer.current = window.setTimeout(() => {
      element.classList.remove(styles.playing)
      holdTimer.current = null
    }, reducedMotion ? EFFECT_HOLD_REDUCED : EFFECT_HOLD)
  }

  const iconElement = icon != null ? (
    <span className={styles.icon} aria-hidden="true">
      {icon}
    </span>
  ) : null

  return (
    <button
      type={type}
      className={buttonClassName(variant, className)}
      onClick={handleClick}
      {...props}
    >
      {iconPosition === "start" ? iconElement : null}
      {children == null ? null : (
        <span className={styles.label}>{children}</span>
      )}
      {iconPosition === "end" ? iconElement : null}
      <span className={styles.scan} aria-hidden="true" />
      {CORNER_CLASSES.map((corner) => (
        <span
          key={corner}
          className={`${styles.corner} ${corner}`}
          aria-hidden="true"
        />
      ))}
    </button>
  )
}
