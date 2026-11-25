import type { ComponentProps } from "react"

import styles from "./badge.module.css"

export type BadgeVariant = "live" | "status"

export type BadgeProps = ComponentProps<"span"> & {
  /**
   * `live` renders the animated status dot (BA1).
   * `status` renders the blinking block cursor (BA2).
   */
  variant?: BadgeVariant
}

export function Badge({
  variant = "live",
  className,
  children,
  ...props
}: BadgeProps) {
  const classes = [
    styles.badge,
    variant === "live" ? styles.live : styles.status,
    className,
  ]
    .filter(Boolean)
    .join(" ")

  return (
    <span className={classes} {...props}>
      {variant === "live" ? (
        <span className={styles.dot} aria-hidden="true" />
      ) : null}
      {children}
      {variant === "status" ? (
        <span className={styles.cursor} aria-hidden="true">
          ▍
        </span>
      ) : null}
    </span>
  )
}
