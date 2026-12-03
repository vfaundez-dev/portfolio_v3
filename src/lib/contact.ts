/**
 * Contact submission boundary.
 *
 * There is no backend or email service yet: this module simulates a short
 * request so the form, the validation flow and the AL1 states can be built
 * and validated. Replace the body of `submitContactMessage` with the approved
 * real service when it is selected; the form does not need to change.
 */

export interface ContactMessage {
  nombre: string
  email: string
  asunto: string
  tipo: string
  mensaje: string
}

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

export async function submitContactMessage(
  message: ContactMessage,
): Promise<void> {
  /* The simulated service does not read the payload. */
  void message

  await new Promise<void>((resolve) => {
    window.setTimeout(resolve, SIMULATED_DELAY_MS)
  })

  if (shouldSimulateError()) {
    throw new Error("Simulated contact submission failure")
  }
}
