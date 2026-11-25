import type { ComponentProps, CSSProperties } from "react"

import styles from "./spinner.module.css"

/** Approved Braille sequence. Order is part of the component's identity. */
const FRAMES = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"] as const

export type SpinnerTone =
  | "inherit"
  | "primary"
  | "secondary"
  | "brand"
  | "success"
  | "info"
  | "warning"
  | "danger"

/** Preset sizes in pixels. Any positive number is also accepted. */
export type SpinnerSize = "sm" | "md" | "lg"

const sizeValue: Record<SpinnerSize, number> = {
  sm: 14,
  md: 18,
  lg: 24,
}

const toneClass: Record<SpinnerTone, string> = {
  inherit: styles.inherit,
  primary: styles.primary,
  secondary: styles.secondary,
  brand: styles.brand,
  success: styles.success,
  info: styles.info,
  warning: styles.warning,
  danger: styles.danger,
}

type SpinnerStyle = CSSProperties & {
  "--spinner-size"?: string
  "--spinner-duration"?: string
}

type FrameStyle = CSSProperties & {
  "--frame-index"?: number
}

export type SpinnerProps = Omit<ComponentProps<"span">, "children"> & {
  /** Semantic palette color. Defaults to the inherited text color. */
  tone?: SpinnerTone
  /** Preset size or a pixel value. Defaults to `md` (18px). */
  size?: number | SpinnerSize
  /** Full animation cycle in milliseconds. Defaults to 900 (90ms per frame). */
  duration?: number
  /** Freezes the current frame while keeping it visible. */
  paused?: boolean
}

/**
 * Decorative Braille activity indicator.
 *
 * The ten frames share one fixed cell and alternate through `visibility`, so
 * the glyph never moves or is re-rasterized at a different subpixel position.
 * The animation is pure CSS: no timers, no DOM updates and no layout shifts.
 *
 * The component is intentionally independent from the section that uses it:
 * it knows nothing about roles, counters or loading states. It is hidden from
 * assistive technology by default; a surrounding component that needs an
 * accessible status must own that semantics.
 *
 * `prefers-reduced-motion: reduce` freezes the first frame through CSS.
 */
export function Spinner({
  tone = "inherit",
  size = "md",
  duration = 900,
  paused = false,
  className,
  style,
  "aria-hidden": ariaHidden = "true",
  ...props
}: SpinnerProps) {
  const pixels = typeof size === "number" ? size : sizeValue[size]
  const classes = [
    styles.spinner,
    toneClass[tone],
    paused ? styles.paused : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")

  const mergedStyle: SpinnerStyle = {
    "--spinner-size": `${Math.max(1, pixels)}px`,
    "--spinner-duration": `${Math.max(1, duration)}ms`,
    ...style,
  }

  return (
    <span
      {...props}
      aria-hidden={ariaHidden}
      className={classes}
      style={mergedStyle}
    >
      {FRAMES.map((frame, index) => (
        <span
          key={frame}
          className={styles.frame}
          style={{ "--frame-index": index } as FrameStyle}
        >
          {frame}
        </span>
      ))}
    </span>
  )
}
