import { Fragment, type CSSProperties } from "react"

import { PROFILE } from "@/data/profile"

import { ContactForm } from "./ContactForm"
import styles from "./contact.module.css"

/* Pending links: no real email address or CV file exists yet. */
const EMAIL_PENDING = "#email-pendiente"
const CV_PENDING = "#cv-pendiente"

function GitHubIcon() {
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
      <path d="M9 19c-4.3 1.4 -4.3 -2.5 -6 -3m12 5v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0c-2.4 -1.6 -3.5 -1.3 -3.5 -1.3a4.2 4.2 0 0 0 -.1 3.2a4.6 4.6 0 0 0 -1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2v3.5" />
    </svg>
  )
}

function MailIcon() {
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
      <path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10" />
      <path d="M3 7l9 6l9 -6" />
    </svg>
  )
}

function LinkedInIcon() {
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
      <path d="M8 11v5" />
      <path d="M8 8v.01" />
      <path d="M12 16v-5" />
      <path d="M16 16v-3a2 2 0 1 0 -4 0" />
      <path d="M3 7a4 4 0 0 1 4 -4h10a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-10a4 4 0 0 1 -4 -4l0 -10" />
    </svg>
  )
}

function DownloadIcon() {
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
      <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" />
      <path d="M7 11l5 5l5 -5" />
      <path d="M12 4l0 12" />
    </svg>
  )
}

function ProfileName() {
  const words = PROFILE.identity.name.split(" ")
  let letterIndex = 0

  return (
    <h3
      id="contact-name"
      className={styles.name}
      aria-label={PROFILE.identity.name}
    >
      {words.map((word, wordIndex) => (
        <Fragment key={`${word}-${wordIndex}`}>
          {wordIndex > 0 ? " " : null}
          <span className={styles.word} aria-hidden="true">
            {Array.from(word).map((letter) => {
              const index = letterIndex
              letterIndex += 1

              return (
                <i
                  key={index}
                  style={{ "--i": index } as CSSProperties}
                >
                  {letter}
                </i>
              )
            })}
          </span>
        </Fragment>
      ))}
    </h3>
  )
}

/**
 * Contact section.
 *
 * Uses the approved VIM composition: profile card on the left and form on the
 * right, with the AL1 alert reserved area inside the form. Submission is
 * simulated until a real service is approved.
 */
export function Contact() {
  return (
    <section
      id="contacto"
      aria-labelledby="contacto-title"
      className={styles.section}
    >
      <div className={styles.inner}>
        <div className={styles.divider}>
          <span className={styles.tag}>[ CONTACTO ]</span>
          <span className={styles.rule} aria-hidden="true" />
        </div>

        <h2 id="contacto-title" tabIndex={-1} className={styles.title}>
          Contacto
        </h2>

        <div className={styles.shell}>
          <article
            className={`${styles.panel} ${styles.profileCard}`}
            aria-labelledby="contact-name"
          >
            <div className={styles.statusline} aria-hidden="true">
              <span className={styles.statusMode}>NORMAL</span>
              <span className={styles.statusFile}>perfil.md</span>
            </div>

            <div className={styles.profileBody}>
              <div className={styles.avatar}>
                <div className={styles.avatarScreen}>
                  <img
                    src={PROFILE.identity.avatar}
                    alt={`Retrato de ${PROFILE.identity.name}`}
                    width={360}
                    height={360}
                    loading="lazy"
                  />
                  <span className={styles.avatarScan} aria-hidden="true" />
                </div>
              </div>

              <span className={styles.availability}>
                <i aria-hidden="true" />
                Disponible
              </span>

              <ProfileName />

              <ul className={styles.roles}>
                {PROFILE.identity.roles.map((role) => (
                  <li key={role}>
                    <em aria-hidden="true" />
                    {role}
                  </li>
                ))}
              </ul>

              <div className={styles.socials}>
                <a
                  className={styles.social}
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  data-tip="GitHub"
                >
                  <GitHubIcon />
                </a>
                <a
                  className={styles.social}
                  href={EMAIL_PENDING}
                  aria-label="Email (dirección pendiente)"
                  data-tip="Email"
                >
                  <MailIcon />
                </a>
                <a
                  className={styles.social}
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  data-tip="LinkedIn"
                >
                  <LinkedInIcon />
                </a>
              </div>
            </div>

            <div className={styles.cvFooter}>
              <a
                className={styles.cv}
                href={CV_PENDING}
                aria-label="Descargar CV (archivo pendiente)"
              >
                <DownloadIcon />
                <span className={styles.cvLabel}>Descargar CV</span>
                <span className={styles.cvCommand} aria-hidden="true">
                  $ ./descargar_cv.sh
                </span>
              </a>
            </div>
          </article>

          <ContactForm />
        </div>
      </div>
    </section>
  )
}
