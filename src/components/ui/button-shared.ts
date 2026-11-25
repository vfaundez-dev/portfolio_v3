import type { ReactNode } from "react"

import styles from "./button.module.css"

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "danger"
  | "highlight"

export type ButtonIconPosition = "start" | "end"

/**
 * Props shared by `Button` (<button>) and `ButtonLink` (<a>).
 * Element-specific props come from each component's native type.
 */
export type ButtonBaseProps = {
  /**
   * Visual meaning of the control. The disabled state is handled through the
   * native `disabled` attribute, not as a variant.
   */
  variant?: ButtonVariant
  /** Decorative icon rendered next to the label (use Tabler icons). */
  icon?: ReactNode
  /** Icon position relative to the label. Defaults to `start`. */
  iconPosition?: ButtonIconPosition
}

const variantClass: Record<ButtonVariant, string> = {
  primary: styles.primary,
  secondary: styles.secondary,
  success: styles.success,
  warning: styles.warning,
  danger: styles.danger,
  highlight: styles.highlight,
}

/**
 * Variants that use the solid treatment (B2 stepped background + glow).
 * Listed explicitly instead of deriving it from "every variant except
 * secondary", so a new variant cannot change the visual treatment by accident.
 */
const solidVariants: ReadonlySet<ButtonVariant> = new Set<ButtonVariant>([
  "primary",
  "success",
  "warning",
  "danger",
  "highlight",
])

/** Class composition shared by `Button` and `ButtonLink`. */
export function buttonClassName(
  variant: ButtonVariant = "primary",
  className?: string,
): string {
  return [
    styles.button,
    variantClass[variant],
    solidVariants.has(variant) ? styles.solid : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")
}
