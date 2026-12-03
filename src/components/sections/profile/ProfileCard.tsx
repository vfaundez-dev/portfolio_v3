import { Fragment } from "react"

import type {
  ProfileDetails,
  ProfileIdentity,
  ProfileLinks,
  ProfileLookingForItem,
  ProfileService,
} from "@/data/profile"

import { TerminalHeader } from "./TerminalHeader"
import styles from "./profile-card.module.css"

interface ProfileCardProps {
  identity: ProfileIdentity
  details: ProfileDetails
  services: ProfileService[]
  lookingFor: ProfileLookingForItem[]
  links: ProfileLinks
}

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

export function ProfileCard({
  identity,
  details,
  services,
  lookingFor,
  links,
}: ProfileCardProps) {
  return (
    <article className={styles.card} aria-labelledby="profile-card-title">
      <TerminalHeader path="vfh@dev: ~/servicios" />

      <div className={styles.banner} aria-hidden="true" />

      <div className={styles.avatar}>
        <div className={styles.bezel}>
          <div className={styles.screen}>
            <img
              className={styles.shot}
              src={identity.avatar}
              alt={`Avatar de ${identity.name}`}
              width={1254}
              height={1254}
              decoding="async"
            />
            <span className={styles.led} aria-hidden="true" />
          </div>
        </div>
        <span className={styles.avatarDot} aria-hidden="true" />
      </div>

      <div className={styles.body}>
        <h3 id="profile-card-title" className={styles.title}>
          <span className={styles.titleMark} aria-hidden="true">
            ❯
          </span>
          <span>{identity.name}</span>
        </h3>

        <p className={styles.roles}>
          {identity.roles.map((role, index) => (
            <Fragment key={role}>
              {index > 0 ? (
                <i className={styles.roleSep} aria-hidden="true">
                  |
                </i>
              ) : null}
              <span>{role}</span>
            </Fragment>
          ))}
        </p>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <small>Ubicación</small>
            <b>{details.location}</b>
          </div>
          <div className={styles.stat}>
            <small>Modalidad</small>
            <b>{details.modality}</b>
          </div>
          <div className={styles.stat}>
            <small>Disponible</small>
            <b>{details.availability}</b>
          </div>
        </div>
      </div>

      <div className={styles.block}>
        <p className={styles.label}>[servicios]</p>
        <div className={styles.services}>
          {services.map((service) => (
            <div className={styles.service} key={service.id}>
              <span className={styles.marker} aria-hidden="true">
                ▸
              </span>
              <b>{service.title}</b>
              <p>{service.description}</p>
            </div>
          ))}
        </div>

        <p className={`${styles.label} ${styles.labelSep}`}>[busco]</p>
        <div className={styles.tags}>
          {lookingFor.map((item) => (
            <span
              className={[
                styles.tag,
                item.type === "opportunity" ? styles.tagAlt : "",
              ]
                .filter(Boolean)
                .join(" ")}
              key={item.id}
            >
              {item.label}
            </span>
          ))}
        </div>
      </div>

      <div className={styles.actions}>
        <a
          className={`${styles.btn} ${styles.btnGhost}`}
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          <GitHubIcon />
          <span>GitHub</span>
        </a>
        <a
          className={`${styles.btn} ${styles.btnGhost}`}
          href={links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          <LinkedInIcon />
          <span>LinkedIn</span>
        </a>
        <a
          className={`${styles.btn} ${styles.btnPrimary}`}
          href={`mailto:${links.email}`}
        >
          <span>Email</span>
          <MailIcon />
        </a>
      </div>
    </article>
  )
}
