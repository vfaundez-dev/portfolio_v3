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

export type ButtonLinkProps = ComponentProps<"a"> &
  ButtonBaseProps & {
    /** Destination URL. Required: use a disabled `Button` when none exists. */
    href: string
  }

/**
 * Native `<a>` with the approved portfolio button styling.
 *
 * Links have no disabled state: when a project URL is unavailable, render a
 * disabled `Button` instead so the approved disabled geometry and behavior
 * are preserved.
 *
 * Icon-only links have no visible label: provide an accessible name
 * (for example `aria-label`) so the link can be announced.
 *
 * Every activation plays the approved CRT Activation + Phosphor Pulse click
 * effect. The same logic lives in `Button`, keeping both components identical
 * without adding a shared module outside this component.
 */
export function ButtonLink({
  href,
  variant,
  icon,
  iconPosition = "start",
  className,
  children,
  onClick,
  ...props
}: ButtonLinkProps) {
  const holdTimer = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (holdTimer.current !== null) {
        window.clearTimeout(holdTimer.current)
      }
    },
    [],
  )

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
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
    <a
      href={href}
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
    </a>
  )
}
