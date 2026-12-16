import {
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  useSyncExternalStore,
  type Ref,
} from "react"

import styles from "./contact-form.module.css"

/**
 * Google reCAPTCHA v2 checkbox, rendered explicitly.
 *
 * Netlify validates the `g-recaptcha-response` value of the POST on its own
 * (custom reCAPTCHA 2 setup: `SITE_RECAPTCHA_KEY` / `SITE_RECAPTCHA_SECRET` in
 * the Netlify environment). This component only renders the widget and reports
 * its token; it never sees the secret key.
 *
 * Nothing runs on the server or during hydration: the markup is an empty,
 * fixed-height placeholder, and Google's script is loaded in the browser only
 * once the widget is about to enter the viewport.
 */

interface RenderParameters {
  sitekey: string
  theme: "light" | "dark"
  callback: (token: string) => void
  "expired-callback": () => void
  "error-callback": () => void
}

interface GreCaptcha {
  ready: (callback: () => void) => void
  render: (container: HTMLElement, parameters: RenderParameters) => number
  reset: (widgetId?: number) => void
}

declare global {
  interface Window {
    grecaptcha?: GreCaptcha
  }
}

const SCRIPT_SRC = "https://www.google.com/recaptcha/api.js?render=explicit&hl=es"
const SCRIPT_TIMEOUT_MS = 15_000
/** Native width and height of the standard v2 checkbox, in CSS pixels. */
const WIDGET_WIDTH = 304

export const CAPTCHA_LOAD_ERROR =
  "No pudimos cargar la verificación reCAPTCHA. Revisa tu conexión e inténtalo nuevamente."

let scriptPromise: Promise<GreCaptcha> | null = null

function loadRecaptcha(): Promise<GreCaptcha> {
  if (scriptPromise) return scriptPromise

  scriptPromise = new Promise<GreCaptcha>((resolve, reject) => {
    const fail = (script?: HTMLScriptElement) => {
      script?.remove()
      scriptPromise = null
      reject(new Error("reCAPTCHA script failed to load"))
    }

    const script = document.createElement("script")
    const timeout = window.setTimeout(() => fail(script), SCRIPT_TIMEOUT_MS)

    script.src = SCRIPT_SRC
    script.async = true
    script.defer = true
    script.onerror = () => {
      window.clearTimeout(timeout)
      fail(script)
    }
    script.onload = () => {
      window.clearTimeout(timeout)

      const api = window.grecaptcha

      if (!api) return fail(script)

      api.ready(() => resolve(api))
    }

    document.head.appendChild(script)
  })

  return scriptPromise
}

function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange)

  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  })

  return () => observer.disconnect()
}

function readTheme(): "light" | "dark" {
  return document.documentElement.classList.contains("light") ? "light" : "dark"
}

function readServerTheme(): "light" | "dark" {
  return "dark"
}

export interface RecaptchaHandle {
  /** Clears the checkbox. Tokens are single-use, so call it after every submit. */
  reset: () => void
}

interface RecaptchaProps {
  siteKey: string | undefined
  /** Receives the token when solved, and `null` when it is cleared or expires. */
  onChange: (token: string | null) => void
  onExpired: () => void
  ref?: Ref<RecaptchaHandle>
}

type Status = "idle" | "loading" | "ready" | "error"

export function Recaptcha({ siteKey, onChange, onExpired, ref }: RecaptchaProps) {
  const theme = useSyncExternalStore(subscribeToTheme, readTheme, readServerTheme)
  const [status, setStatus] = useState<Status>("idle")
  const rootRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const widgetRef = useRef<HTMLDivElement>(null)
  const widgetId = useRef<number | null>(null)
  const handlers = useRef({ onChange, onExpired })

  useEffect(() => {
    handlers.current = { onChange, onExpired }
  })

  useImperativeHandle(ref, () => ({
    reset: () => {
      handlers.current.onChange(null)

      if (widgetId.current !== null) window.grecaptcha?.reset(widgetId.current)
    },
  }))

  // Start loading Google's script only when the widget is about to be seen.
  useEffect(() => {
    if (status !== "idle") return

    const root = rootRef.current

    if (!root || typeof IntersectionObserver === "undefined") {
      setStatus("loading")
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStatus("loading")
          observer.disconnect()
        }
      },
      { rootMargin: "400px 0px" },
    )

    observer.observe(root)

    return () => observer.disconnect()
  }, [status])

  useEffect(() => {
    if (status !== "loading") return

    if (!siteKey) {
      setStatus("error")
      return
    }

    let cancelled = false

    loadRecaptcha().then(
      () => {
        if (!cancelled) setStatus("ready")
      },
      () => {
        if (!cancelled) setStatus("error")
      },
    )

    return () => {
      cancelled = true
    }
  }, [status, siteKey])

  // Render the widget; a theme change mounts a fresh container and a new widget.
  useEffect(() => {
    const container = widgetRef.current
    const api = window.grecaptcha

    if (status !== "ready" || !container || !api || !siteKey) return

    handlers.current.onChange(null)

    try {
      widgetId.current = api.render(container, {
        sitekey: siteKey,
        theme,
        callback: (token) => handlers.current.onChange(token),
        "expired-callback": () => {
          handlers.current.onChange(null)
          handlers.current.onExpired()
        },
        "error-callback": () => {
          handlers.current.onChange(null)
          setStatus("error")
        },
      })
    } catch {
      setStatus("error")
    }

    return () => {
      widgetId.current = null
    }
  }, [status, theme, siteKey])

  // The fixed-size checkbox is scaled down on screens narrower than 304px.
  useEffect(() => {
    const frame = frameRef.current

    if (!frame || typeof ResizeObserver === "undefined") return

    const update = () => {
      const scale = Math.min(1, frame.clientWidth / WIDGET_WIDTH)

      frame.style.setProperty("--captcha-scale", String(scale))
    }
    const observer = new ResizeObserver(update)

    update()
    observer.observe(frame)

    return () => observer.disconnect()
  }, [])

  return (
    <div className={styles.captcha} ref={rootRef}>
      <div className={styles.captchaFrame} ref={frameRef} data-status={status}>
        {status === "ready" ? (
          <div key={theme} ref={widgetRef} className={styles.captchaWidget} />
        ) : status === "error" ? (
          <div className={styles.captchaFailure} role="alert">
            <p>{CAPTCHA_LOAD_ERROR}</p>
            {siteKey ? (
              <button type="button" onClick={() => setStatus("loading")}>
                Reintentar
              </button>
            ) : null}
          </div>
        ) : (
          <div className={styles.captchaPlaceholder} aria-hidden="true">
            Cargando verificación…
          </div>
        )}
      </div>
    </div>
  )
}
