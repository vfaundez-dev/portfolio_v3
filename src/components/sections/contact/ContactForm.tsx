import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react"
import {
  Controller,
  useForm,
  type FieldErrors,
  type UseFormRegisterReturn,
} from "react-hook-form"

import { Alert } from "@/components/ui/alert"
import { submitContactMessage, type ContactMessage } from "@/lib/contact"

import panel from "./contact.module.css"
import styles from "./contact-form.module.css"
import { Recaptcha, type RecaptchaHandle } from "./Recaptcha"

/** Public reCAPTCHA v2 site key, injected at build time. */
const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY
/**
 * Always required in production. In development there is no Netlify endpoint,
 * so the widget is only used when a (test) site key is configured locally.
 */
const CAPTCHA_ENABLED = !import.meta.env.DEV || Boolean(RECAPTCHA_SITE_KEY)
const CAPTCHA_REQUIRED_MESSAGE = "Confirma que no eres un robot."
const CAPTCHA_EXPIRED_MESSAGE =
  "La verificación expiró. Márcala nuevamente antes de enviar."

type TopicValue = "general" | "cotizacion" | "soporte" | "desarrollo" | "rpa"

type ContactFormValues = Omit<ContactMessage, "tipo"> & {
  tipo: TopicValue | ""
}

type SubmissionStatus = "loading" | "error" | "success"

interface Submission {
  id: number
  status: SubmissionStatus
}

const TOPICS: Array<{ value: TopicValue; label: string }> = [
  { value: "general", label: "Consulta General" },
  { value: "cotizacion", label: "Cotización" },
  { value: "soporte", label: "Soporte Técnico" },
  { value: "desarrollo", label: "Desarrollo Web" },
  { value: "rpa", label: "Automatizaciones" },
]

const ALERT_MESSAGES: Record<SubmissionStatus, string> = {
  loading: "Enviando tu mensaje, por favor espera…",
  error: "No pudimos enviar tu mensaje. Inténtalo nuevamente.",
  success:
    "¡Mensaje enviado con éxito! Pronto nos pondremos en contacto contigo.",
}

const FIELD_ORDER: ReadonlyArray<keyof ContactFormValues> = [
  "nombre",
  "email",
  "asunto",
  "tipo",
  "mensaje",
]

function requiredWithMin(min: number, minMessage: string) {
  return (value: string) => {
    const clean = value.trim()

    if (clean.length === 0) return "Este campo es obligatorio."
    if (clean.length < min) return minMessage

    return true
  }
}

function validateEmail(value: string) {
  const clean = value.trim()

  if (clean.length === 0) return "Este campo es obligatorio."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean)) {
    return "Ingresa un correo electrónico válido."
  }

  return true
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

function ChevronDownIcon({ className }: { className?: string }) {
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
      className={className}
    >
      <path d="M6 9l6 6l6 -6" />
    </svg>
  )
}

function SendIcon() {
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
      <path d="M10 14l11 -11" />
      <path d="M21 3l-6.5 18a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5" />
    </svg>
  )
}

function FieldError({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p className={styles.fieldError} id={id}>
      <AlertCircleIcon />
      <span>{children}</span>
    </p>
  )
}

interface TextFieldProps {
  id: string
  label: string
  registration: UseFormRegisterReturn
  error?: string
  type?: "text" | "email"
  autoComplete?: string
  textarea?: boolean
}

function TextField({
  id,
  label,
  registration,
  error,
  type = "text",
  autoComplete,
  textarea = false,
}: TextFieldProps) {
  const invalid = Boolean(error)
  const describedBy = error ? `${id}-error` : undefined

  return (
    <div className={`${styles.field} ${invalid ? styles.invalid : ""}`}>
      {textarea ? (
        <textarea
          id={id}
          placeholder=" "
          required
          aria-invalid={invalid ? "true" : undefined}
          aria-describedby={describedBy}
          {...registration}
        />
      ) : (
        <input
          id={id}
          type={type}
          autoComplete={autoComplete}
          placeholder=" "
          required
          aria-invalid={invalid ? "true" : undefined}
          aria-describedby={describedBy}
          {...registration}
        />
      )}

      <label htmlFor={id}>{label}</label>

      {error ? <FieldError id={`${id}-error`}>{error}</FieldError> : null}
    </div>
  )
}

interface TopicSelectProps {
  value: TopicValue | ""
  onChange: (value: TopicValue) => void
  onBlur: () => void
  fieldRef: (node: HTMLButtonElement | null) => void
  invalid: boolean
}

function TopicSelect({
  value,
  onChange,
  onBlur,
  fieldRef,
  invalid,
}: TopicSelectProps) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement | null>(null)
  const optionRefs = useRef<Array<HTMLLIElement | null>>([])

  const selectedIndex = TOPICS.findIndex((topic) => topic.value === value)
  const selected = selectedIndex >= 0 ? TOPICS[selectedIndex] : null

  useEffect(() => {
    if (!open) return

    const handleDocumentClick = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    document.addEventListener("click", handleDocumentClick)

    return () => document.removeEventListener("click", handleDocumentClick)
  }, [open])

  const setButtonRef = (node: HTMLButtonElement | null) => {
    buttonRef.current = node
    fieldRef(node)
  }

  const focusOption = (index: number) => {
    optionRefs.current[index]?.focus()
  }

  const openMenu = () => {
    setOpen(true)
    window.requestAnimationFrame(() => {
      focusOption(selectedIndex >= 0 ? selectedIndex : 0)
    })
  }

  const select = (next: TopicValue) => {
    onChange(next)
    setOpen(false)
    buttonRef.current?.focus()
  }

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    const next = event.relatedTarget

    if (next instanceof Node && event.currentTarget.contains(next)) return

    setOpen(false)
    onBlur()
  }

  const handleOptionKeyDown = (
    event: KeyboardEvent<HTMLLIElement>,
    index: number,
  ) => {
    const count = TOPICS.length
    let nextIndex: number | null = null

    if (event.key === "ArrowDown") {
      nextIndex = (index + 1) % count
    } else if (event.key === "ArrowUp") {
      nextIndex = (index - 1 + count) % count
    } else if (event.key === "Home") {
      nextIndex = 0
    } else if (event.key === "End") {
      nextIndex = count - 1
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      select(TOPICS[index].value)
      return
    } else if (event.key === "Escape") {
      event.preventDefault()
      setOpen(false)
      buttonRef.current?.focus()
      return
    } else if (event.key === "Tab") {
      setOpen(false)
      return
    }

    if (nextIndex !== null) {
      event.preventDefault()
      focusOption(nextIndex)
    }
  }

  return (
    <div
      ref={rootRef}
      onBlur={handleBlur}
      className={open ? styles.topicOpen : undefined}
      data-floating={open || selected !== null ? "true" : "false"}
    >
      {/*
        Button + listbox popup: focus moves into the options, so the trigger is
        not a combobox. The required state is exposed through aria-describedby.
      */}
      <button
        id="topic-button"
        ref={setButtonRef}
        className={styles.pick}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="topic-menu"
        aria-labelledby="topic-label topic-value"
        aria-invalid={invalid ? "true" : undefined}
        aria-describedby={
          invalid ? "topic-required error-tipo" : "topic-required"
        }
        onClick={() => {
          if (open) {
            setOpen(false)
          } else {
            openMenu()
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault()
            if (!open) openMenu()
          } else if (event.key === "Escape") {
            setOpen(false)
          }
        }}
      >
        <span className={styles.pickValue} id="topic-value">
          {selected?.label ?? ""}
        </span>
      </button>

      <label htmlFor="topic-button" id="topic-label" className={styles.topicLabel}>
        Tipo de consulta
      </label>
      <span id="topic-required" className="sr-only">
        Obligatorio
      </span>

      <ChevronDownIcon className={styles.chev} />

      <ul
        id="topic-menu"
        className={styles.selectMenu}
        role="listbox"
        aria-labelledby="topic-label"
        hidden={!open}
      >
        {TOPICS.map((topic, index) => (
          <li
            key={topic.value}
            ref={(node) => {
              optionRefs.current[index] = node
            }}
            className={styles.option}
            role="option"
            tabIndex={-1}
            aria-selected={topic.value === value}
            onClick={() => select(topic.value)}
            onKeyDown={(event) => handleOptionKeyDown(event, index)}
          >
            {topic.label}
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * Contact form with React Hook Form validation and the approved AL1 states.
 *
 * Submission goes through `submitContactMessage` (Netlify Forms in production,
 * detected via the static blueprint in `public/__forms.html`). The alert area
 * has no reserved height: it shows the idle hint or the current alert and
 * adapts to its content.
 */
export function ContactForm() {
  const {
    register,
    control,
    handleSubmit,
    reset,
    setFocus,
    formState: { errors },
  } = useForm<ContactFormValues>({
    mode: "onSubmit",
    reValidateMode: "onChange",
    shouldFocusError: false,
    defaultValues: {
      nombre: "",
      email: "",
      asunto: "",
      tipo: "",
      mensaje: "",
      "bot-field": "",
    },
  })

  const [submission, setSubmission] = useState<Submission | null>(null)
  const submissionId = useRef(0)
  const inFlight = useRef(false)
  const captchaRef = useRef<RecaptchaHandle>(null)
  const [captchaToken, setCaptchaToken] = useState<string | null>(null)
  const [captchaError, setCaptchaError] = useState<string | null>(null)

  const isLoading = submission?.status === "loading"

  const handleCaptchaChange = (token: string | null) => {
    setCaptchaToken(token)

    if (token) setCaptchaError(null)
  }

  const submitForm = handleSubmit(
    async (values) => {
      if (inFlight.current) return
      if (CAPTCHA_ENABLED && !captchaToken) return

      inFlight.current = true
      setSubmission({ id: ++submissionId.current, status: "loading" })

      try {
        // The message carries the readable topic label, not the internal value.
        const topic = TOPICS.find((item) => item.value === values.tipo)

        await submitContactMessage({
          ...values,
          tipo: topic?.label ?? values.tipo,
          "g-recaptcha-response": captchaToken ?? undefined,
        })
        setSubmission({ id: ++submissionId.current, status: "success" })
        reset()
      } catch {
        setSubmission({ id: ++submissionId.current, status: "error" })
      } finally {
        // A reCAPTCHA token is single-use: the next attempt needs a new one.
        captchaRef.current?.reset()
        inFlight.current = false
      }
    },
    (formErrors: FieldErrors<ContactFormValues>) => {
      const firstInvalid = FIELD_ORDER.find((field) => formErrors[field])

      if (firstInvalid) setFocus(firstInvalid)
    },
  )

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (CAPTCHA_ENABLED && !captchaToken) {
      setCaptchaError(CAPTCHA_REQUIRED_MESSAGE)
    }

    return submitForm(event)
  }

  const handleAlertClose = (id: number) => {
    setSubmission((current) =>
      current && current.id === id && current.status !== "loading"
        ? null
        : current,
    )
  }

  return (
    <form
      className={`${panel.panel} ${styles.form}`}
      aria-labelledby="contact-form-title"
      aria-busy={isLoading}
      noValidate
      onSubmit={onSubmit}
    >
      <div className={panel.statusline} aria-hidden="true">
        <span className={panel.statusMode}>INSERT</span>
        <span className={panel.statusFile}>mensaje.md</span>
      </div>

      <div className={styles.formBody}>
        <div className={styles.formIntro}>
          <h3 id="contact-form-title">¿Trabajamos juntos?</h3>
          <p>Cuéntame qué necesitas y revisemos cómo puedo ayudar.</p>
        </div>

        <div className={styles.formRow}>
          <TextField
            id="contact-nombre"
            label="Nombre y Apellido"
            autoComplete="name"
            error={errors.nombre?.message}
            registration={register("nombre", {
              validate: requiredWithMin(4, "Ingresa al menos 4 caracteres."),
            })}
          />

          <TextField
            id="contact-email"
            label="Email"
            type="email"
            autoComplete="email"
            error={errors.email?.message}
            registration={register("email", { validate: validateEmail })}
          />
        </div>

        <div className={styles.formRow}>
          <TextField
            id="contact-asunto"
            label="Asunto"
            error={errors.asunto?.message}
            registration={register("asunto", {
              validate: requiredWithMin(4, "Ingresa al menos 4 caracteres."),
            })}
          />

          <div
            className={`${styles.field} ${styles.selectField} ${
              errors.tipo ? styles.invalid : ""
            }`}
            data-field="tipo"
          >
            <Controller
              control={control}
              name="tipo"
              rules={{
                validate: (value) =>
                  value !== "" || "Selecciona un tipo de consulta.",
              }}
              render={({ field }) => (
                <TopicSelect
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  fieldRef={field.ref}
                  invalid={Boolean(errors.tipo)}
                />
              )}
            />

            {errors.tipo ? (
              <FieldError id="error-tipo">{errors.tipo.message}</FieldError>
            ) : null}
          </div>
        </div>

        <TextField
          id="contact-mensaje"
          label="Mensaje"
          textarea
          error={errors.mensaje?.message}
          registration={register("mensaje", {
            validate: requiredWithMin(6, "Ingresa al menos 6 caracteres."),
          })}
        />

        {/*
          Honeypot for Netlify spam filtering. `hidden` removes it from view,
          the tab order and the accessibility tree; bots that fill every input
          reveal themselves by completing it.
        */}
        <div hidden>
          <label>
            No completes este campo si eres una persona
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...register("bot-field")}
            />
          </label>
        </div>

        {CAPTCHA_ENABLED ? (
          <div>
            <Recaptcha
              ref={captchaRef}
              siteKey={RECAPTCHA_SITE_KEY}
              onChange={handleCaptchaChange}
              onExpired={() => setCaptchaError(CAPTCHA_EXPIRED_MESSAGE)}
            />

            <div className={styles.captchaError} aria-live="polite">
              {captchaError ? (
                <FieldError id="error-captcha">{captchaError}</FieldError>
              ) : null}
            </div>
          </div>
        ) : null}

        <div className={styles.alertSlot}>
          {submission ? (
            <Alert
              key={submission.id}
              type={submission.status}
              variant="base"
              autoHideAfter={
                submission.status === "success" ? 5000 : undefined
              }
              dismissible={submission.status !== "loading"}
              onClose={() => handleAlertClose(submission.id)}
            >
              {ALERT_MESSAGES[submission.status]}
            </Alert>
          ) : (
            <p className={styles.alertIdle}>
              Todos los campos son obligatorios.
            </p>
          )}
        </div>

        <button className={styles.send} type="submit" disabled={isLoading}>
          <span>Enviar mensaje</span>
          <SendIcon />
        </button>

        <p className={styles.privacy}>
          Los datos enviados se utilizarán para gestionar y responder tu
          consulta.
        </p>
      </div>
    </form>
  )
}
