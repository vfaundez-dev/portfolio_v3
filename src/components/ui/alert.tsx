import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react"

import styles from "./alert.module.css"

/** Duration of the exit transition plus a short margin before unmounting. */
const EXIT_MS = 300
/** Approved pause before resuming the remaining countdown. */
const RESUME_MS = 2000

export type AlertType =
  | "success"
  | "info"
  | "warning"
  | "error"
  | "loading"
  | "generic"

export type AlertVariant = "base" | "line"
export type AlertRole = "status" | "alert"
export type AlertCloseReason = "dismiss" | "timeout"

type SemanticType = Exclude<AlertType, "generic">

export type AlertProps = Omit<ComponentProps<"div">, "role" | "children"> & {
  /** Semantic type or the neutral generic alert. */
  type: AlertType
  /** `base` grows with the message; `line` keeps one truncated line. */
  variant?: AlertVariant
  /** The message. It is the only textual content of the alert. */
  children: ReactNode
  /**
   * Only used by `type="generic"` (G2). Any inline Tabler icon.
   * Omit it to render G1 (no icon). Semantic types keep their own icon.
   */
  icon?: ReactNode
  /**
   * Accessible role. Defaults to `status` for success/info/loading/generic
   * and `alert` for warning/error.
   */
  role?: AlertRole
  /**
   * Auto-close after this many milliseconds. Omit it (or pass 0) to keep the
   * alert until the user closes it. The contact form uses 5000 for the
   * non-blocking messages.
   */
  autoHideAfter?: number
  /** Called once, after the exit animation finishes. */
  onClose?: (reason: AlertCloseReason) => void
  /** Accessible name of the close button. */
  closeLabel?: string
  /**
   * Whether the close button is rendered. Defaults to `true`. Use `false`
   * for states that must stay visible until the consumer replaces them.
   */
  dismissible?: boolean
}

const DEFAULT_ROLE: Record<AlertType, AlertRole> = {
  success: "status",
  info: "status",
  warning: "alert",
  error: "alert",
  loading: "status",
  generic: "status",
}

const TYPE_CLASS: Record<AlertType, string> = {
  success: styles.success,
  info: styles.info,
  warning: styles.warning,
  error: styles.error,
  loading: styles.loading,
  generic: styles.generic,
}

/* -------------------------------------------------------------------------
 * Tabler icons (24 px, stroke 2). Declared locally, following the existing
 * ProjectCard and SkillPill convention: no icon dependency is introduced.
 * ---------------------------------------------------------------------- */

function CircleCheckIcon() {
  return (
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
      <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
      <path d="M9 12l2 2l4 -4" />
    </svg>
  )
}

function InfoCircleIcon() {
  return (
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
      <path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" />
      <path d="M12 9h.01" />
      <path d="M11 12h1v4h1" />
    </svg>
  )
}

function AlertTriangleIcon() {
  return (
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
      <path d="M12 9v4" />
      <path d="M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0" />
      <path d="M12 16h.01" />
    </svg>
  )
}

function AlertCircleIcon() {
  return (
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
      <path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" />
      <path d="M12 8v4" />
      <path d="M12 16h.01" />
    </svg>
  )
}

function LoaderIcon() {
  return (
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
      <path d="M12 3a9 9 0 1 0 9 9" />
    </svg>
  )
}

function CloseIcon() {
  return (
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
  )
}

const DEFAULT_ICON: Record<SemanticType, ReactNode> = {
  success: <CircleCheckIcon />,
  info: <InfoCircleIcon />,
  warning: <AlertTriangleIcon />,
  error: <AlertCircleIcon />,
  loading: <LoaderIcon />,
}

/* ---------------------------------------------------------------------- */

type TimerRef = { current: number | null }

function clearTimer(ref: TimerRef) {
  if (ref.current !== null) {
    window.clearTimeout(ref.current)
    ref.current = null
  }
}

/**
 * AL1 alert.
 *
 * Semantic types get their approved color and icon; the generic type is
 * neutral and can render an optional icon. The text is always
 * `--foreground`. The component owns its exit animation and calls
 * `onClose` once, after it finishes; remount with a new `key` to show the
 * same alert again.
 */
export function Alert({
  type,
  variant = "base",
  children,
  icon,
  role,
  autoHideAfter = 0,
  onClose,
  closeLabel = "Cerrar alerta",
  dismissible = true,
  className,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
  ...rest
}: AlertProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const onCloseRef = useRef(onClose)
  const [phase, setPhase] = useState<"open" | "closing" | "closed">("open")
  const phaseRef = useRef<"open" | "closing" | "closed">("open")

  /** Milliseconds left when running, or preserved while paused. */
  const remaining = useRef(0)
  const startedAt = useRef(0)
  const countdownTimer = useRef<number | null>(null)
  const resumeTimer = useRef<number | null>(null)
  const exitTimer = useRef<number | null>(null)
  const pointerInside = useRef(false)
  const focusInside = useRef(false)

  const autoHide = autoHideAfter > 0 ? autoHideAfter : 0

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  const requestClose = useCallback((reason: AlertCloseReason) => {
    if (phaseRef.current !== "open") return

    phaseRef.current = "closing"
    clearTimer(countdownTimer)
    clearTimer(resumeTimer)

    /* Freeze the current height so the max-height transition can run. */
    const element = rootRef.current
    if (element) {
      element.style.maxHeight = `${element.offsetHeight}px`
      void element.offsetHeight
    }

    setPhase("closing")
    exitTimer.current = window.setTimeout(() => {
      exitTimer.current = null
      phaseRef.current = "closed"
      setPhase("closed")
      onCloseRef.current?.(reason)
    }, EXIT_MS)
  }, [])

  const pauseCountdown = useCallback(() => {
    if (countdownTimer.current === null) return
    remaining.current = Math.max(
      0,
      remaining.current - (window.performance.now() - startedAt.current),
    )
    clearTimer(countdownTimer)
  }, [])

  const startCountdown = useCallback(
    (ms: number) => {
      clearTimer(countdownTimer)
      if (ms <= 0) return
      remaining.current = ms
      startedAt.current = window.performance.now()
      countdownTimer.current = window.setTimeout(() => {
        countdownTimer.current = null
        requestClose("timeout")
      }, ms)
    },
    [requestClose],
  )

  /* Arm the countdown on mount and whenever the duration changes. */
  useEffect(() => {
    if (autoHide <= 0) return
    startCountdown(autoHide)
    return () => {
      clearTimer(countdownTimer)
      clearTimer(resumeTimer)
    }
  }, [autoHide, startCountdown])

  /* Clear everything on unmount; no state updates happen afterwards. */
  useEffect(
    () => () => {
      clearTimer(countdownTimer)
      clearTimer(resumeTimer)
      clearTimer(exitTimer)
    },
    [],
  )

  /* The inline height is the transition start; flip it to 0 once the
     closing class is committed. */
  useLayoutEffect(() => {
    if (phase !== "closing") return
    const element = rootRef.current
    if (element) element.style.maxHeight = "0px"
  }, [phase])

  const pause = (source: "pointer" | "focus") => {
    if (source === "pointer") pointerInside.current = true
    else focusInside.current = true
    clearTimer(resumeTimer)
    pauseCountdown()
  }

  const release = (source: "pointer" | "focus") => {
    if (source === "pointer") pointerInside.current = false
    else focusInside.current = false

    /* Pointer out with focus still inside (or the reverse) stays paused. */
    if (pointerInside.current || focusInside.current) return
    if (phaseRef.current !== "open" || autoHide <= 0) return
    if (remaining.current <= 0) return

    clearTimer(resumeTimer)
    resumeTimer.current = window.setTimeout(() => {
      resumeTimer.current = null
      if (pointerInside.current || focusInside.current) return
      if (phaseRef.current !== "open") return
      startCountdown(remaining.current)
    }, RESUME_MS)
  }

  if (phase === "closed") return null

  const iconNode = type === "generic" ? icon : DEFAULT_ICON[type]
  const classes = [
    styles.alert,
    TYPE_CLASS[type],
    variant === "line" ? styles.line : styles.base,
    phase === "closing" ? styles.closing : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")

  return (
    <div
      {...rest}
      ref={rootRef}
      role={role ?? DEFAULT_ROLE[type]}
      className={classes}
      onMouseEnter={(event) => {
        onMouseEnter?.(event)
        pause("pointer")
      }}
      onMouseLeave={(event) => {
        onMouseLeave?.(event)
        release("pointer")
      }}
      onFocus={(event) => {
        onFocus?.(event)
        pause("focus")
      }}
      onBlur={(event) => {
        onBlur?.(event)
        const next = event.relatedTarget
        if (next instanceof Node && event.currentTarget.contains(next)) return
        release("focus")
      }}
    >
      {iconNode ? (
        <span className={styles.icon} aria-hidden="true">
          {iconNode}
        </span>
      ) : null}

      <div className={styles.message}>{children}</div>

      {dismissible ? (
        <button
          type="button"
          className={styles.close}
          aria-label={closeLabel}
          onClick={() => requestClose("dismiss")}
        >
          <CloseIcon />
        </button>
      ) : null}
    </div>
  )
}
