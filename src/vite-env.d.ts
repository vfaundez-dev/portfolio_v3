/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Public reCAPTCHA v2 site key used by the contact form. */
  readonly VITE_RECAPTCHA_SITE_KEY?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
