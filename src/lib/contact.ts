/**
 * Contact submission boundary.
 *
 * In production the message is sent to Netlify Forms. Netlify detects the form
 * through the static blueprint `public/__forms.html` (the visible form is
 * rendered by React, so it carries no Netlify attributes), and every field
 * name below must match that blueprint.
 *
 * In development there is no Netlify endpoint, so a short request is simulated
 * to build and validate the form states.
 */

export interface ContactMessage {
  nombre: string
  email: string
  asunto: string
  /** Human-readable topic label (for example "Cotización"). */
  tipo: string
  mensaje: string
  /** Honeypot: humans never see it, so it must stay empty. */
  "bot-field"?: string
  /**
   * reCAPTCHA v2 token. Netlify validates it server-side (custom reCAPTCHA 2),
   * so the POST must carry it under this exact name.
   */
  "g-recaptcha-response"?: string
}

const NETLIFY_FORM_NAME = "contacto"
/** Notification email subject; keep it equal to the blueprint's `subject`. */
const NOTIFICATION_SUBJECT = "Nuevo mensaje de contacto | Portfolio VFH"
const REQUEST_TIMEOUT_MS = 15_000
const SIMULATED_DELAY_MS = 1600

/**
 * Development-only failure switch.
 *
 * Append `?contact-error=1` to the URL and submit a valid form to exercise the
 * error state. It is never shown in the interface and is disabled in
 * production builds.
 */
function shouldSimulateError() {
  if (!import.meta.env.DEV) return false

  return new URLSearchParams(window.location.search).get("contact-error") === "1"
}

async function simulateSubmission(): Promise<void> {
  await new Promise<void>((resolve) => {
    window.setTimeout(resolve, SIMULATED_DELAY_MS)
  })

  if (shouldSimulateError()) {
    throw new Error("Simulated contact submission failure")
  }
}

function encodeMessage(message: ContactMessage): string {
  const body = new URLSearchParams()

  body.set("form-name", NETLIFY_FORM_NAME)
  body.set("nombre", message.nombre)
  body.set("email", message.email)
  body.set("asunto", message.asunto)
  body.set("tipo", message.tipo)
  body.set("mensaje", message.mensaje)
  body.set("bot-field", message["bot-field"] ?? "")
  body.set("subject", NOTIFICATION_SUBJECT)
  body.set("g-recaptcha-response", message["g-recaptcha-response"] ?? "")

  return body.toString()
}

async function sendToNetlify(message: ContactMessage): Promise<void> {
  // Netlify would reject the post anyway; fail early without a request.
  if (!message["g-recaptcha-response"]) {
    throw new Error("Contact submission requires a reCAPTCHA response")
  }

  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    // Redirects are NOT followed. Netlify rejects a submission that fails the
    // reCAPTCHA check by redirecting back to the same page; following that
    // redirect would end in a normal 200 response (the page itself) that looks
    // exactly like a success. With `manual`, any redirect surfaces as an
    // `opaqueredirect` response and is treated as a failure below.
    const response = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: encodeMessage(message),
      redirect: "manual",
      signal: controller.signal,
    })

    // Success is only a direct 2xx answer. `fetch` does not throw on HTTP
    // errors, and a redirect is ambiguous (it may be a rejection), so neither
    // is ever reported as sent.
    if (response.type === "opaqueredirect" || response.status >= 300) {
      throw new Error(
        `Contact submission was not accepted (status ${response.status}, type ${response.type})`,
      )
    }

    if (!response.ok) {
      throw new Error(`Contact submission failed with status ${response.status}`)
    }
  } finally {
    window.clearTimeout(timeout)
  }
}

/**
 * Resolves only when the message was accepted. Network errors, timeouts,
 * non-success HTTP responses and redirects (including Netlify's reCAPTCHA
 * rejection) reject, so the form never shows a false success.
 */
export async function submitContactMessage(
  message: ContactMessage,
): Promise<void> {
  if (import.meta.env.DEV) return simulateSubmission()

  return sendToNetlify(message)
}
