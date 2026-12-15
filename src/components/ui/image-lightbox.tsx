import { useEffect, useRef, useState, type ReactNode } from "react"

import styles from "./image-lightbox.module.css"

/* Longer than the CSS fade-out (--lightbox-close), only used as a safety net. */
const CLOSE_FALLBACK_MS = 320

interface ImageLightboxProps {
  /** Full image shown in the overlay. */
  src: string
  /** Alternative text for the enlarged image. */
  alt: string
  /** Short subject (for example the project title) used in accessible names. */
  label: string
  /** The thumbnail rendered inside the trigger button. */
  children: ReactNode
  /** Extra class for the trigger, used by the host to position it. */
  triggerClassName?: string
}

function ZoomIcon() {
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
      <path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
      <path d="M7 10l6 0" />
      <path d="M10 7l0 6" />
      <path d="M21 21l-6 -6" />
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
      aria-hidden="true"
      focusable="false"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  )
}

/**
 * Click-to-enlarge image.
 *
 * The thumbnail (`children`) is wrapped in a native button, so it is
 * keyboard accessible. The overlay is a native modal `<dialog>`: the browser
 * provides the top layer, makes the rest of the page inert, traps Tab and
 * closes on Escape. On top of that this component closes on a click outside
 * the image, locks the page scroll while open and returns focus to the
 * trigger. The enlarged `<img>` is only mounted while open, so it is not
 * downloaded until requested.
 */
export function ImageLightbox({
  src,
  alt,
  label,
  children,
  triggerClassName,
}: ImageLightboxProps) {
  /* `open`: the native dialog is (or is about to be) open.
     `visible`: the fade/scale transition state, kept separate so the dialog
     stays open while the closing animation plays. */
  const [open, setOpen] = useState(false)
  const [visible, setVisible] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closing = useRef(false)
  const closeTimer = useRef<number | null>(null)

  const clearCloseTimer = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }

  /* Closes the native dialog once the fade-out has finished. Idempotent. */
  const finishClose = () => {
    clearCloseTimer()

    const dialog = dialogRef.current
    if (dialog?.open) dialog.close()
  }

  /* Single entry point for the close button, Escape and the outside click.
     Ignored while a close is already in progress, so requests never overlap. */
  const requestClose = () => {
    const dialog = dialogRef.current
    if (!dialog?.open || closing.current) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dialog.close()
      return
    }

    closing.current = true
    setVisible(false)
    /* Fallback in case the transitionend event never fires. */
    closeTimer.current = window.setTimeout(finishClose, CLOSE_FALLBACK_MS)
  }

  useEffect(() => clearCloseTimer, [])

  useEffect(() => {
    if (!open) return

    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()

    /* Flush the hidden-state styles, then reveal on the next render so the
       fade-in and scale transition actually run. */
    if (dialog) void dialog.offsetWidth
    setVisible(true)

    /* Lock the page scroll and keep the layout width while the scrollbar goes. */
    const root = document.documentElement
    const previousOverflow = root.style.overflow
    const previousPadding = root.style.paddingRight
    const scrollbar = window.innerWidth - root.clientWidth

    root.style.overflow = "hidden"
    if (scrollbar > 0) root.style.paddingRight = `${scrollbar}px`

    return () => {
      root.style.overflow = previousOverflow
      root.style.paddingRight = previousPadding
    }
  }, [open])

  /* Native `close` event: fired by `dialog.close()` and, if the browser
     closes the dialog on its own, by a repeated Escape. Resets everything. */
  const handleClose = () => {
    clearCloseTimer()
    closing.current = false
    setVisible(false)
    setOpen(false)
    triggerRef.current?.focus()
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={[styles.trigger, triggerClassName].filter(Boolean).join(" ")}
        aria-haspopup="dialog"
        aria-label={`Ampliar imagen de ${label}`}
        onClick={() => setOpen(true)}
      >
        {children}
        <span className={styles.zoom} aria-hidden="true">
          <ZoomIcon />
        </span>
      </button>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        data-visible={visible}
        aria-label={`Imagen ampliada: ${label}`}
        onClose={handleClose}
        onCancel={(event) => {
          /* Escape: keep the dialog open and run the closing animation. */
          event.preventDefault()
          requestClose()
        }}
        onTransitionEnd={(event) => {
          if (
            closing.current &&
            event.target === event.currentTarget &&
            event.propertyName === "background-color"
          ) {
            finishClose()
          }
        }}
        onClick={(event) => {
          /* Only the empty overlay is the dialog itself; the image and the
             close button are children, so clicking them does not close it. */
          if (event.target === event.currentTarget) requestClose()
        }}
      >
        <button
          type="button"
          className={styles.close}
          aria-label="Cerrar imagen ampliada"
          onClick={requestClose}
        >
          <CloseIcon />
        </button>

        {open ? (
          <img className={styles.image} src={src} alt={alt} decoding="async" />
        ) : null}
      </dialog>
    </>
  )
}
