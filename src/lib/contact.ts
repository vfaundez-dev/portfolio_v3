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

  return body.toString()
}

async function sendToNetlify(message: ContactMessage): Promise<void> {
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const response = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: encodeMessage(message),
      signal: controller.signal,
    })

    if (!response.ok) {
      throw new Error(`Contact submission failed with status ${response.status}`)
    }
  } finally {
    window.clearTimeout(timeout)
  }
}

/**
 * Resolves only when the message was accepted. Network errors, timeouts and
 * non-success HTTP responses reject, so the form never shows a false success.
 */
export async function submitContactMessage(
  message: ContactMessage,
): Promise<void> {
  if (import.meta.env.DEV) return simulateSubmission()

  return sendToNetlify(message)
}
