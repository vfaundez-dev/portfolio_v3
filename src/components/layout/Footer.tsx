import { useEffect, useRef, useState, type ReactNode } from "react"

import { PROFILE } from "@/data/profile"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { BrandLogo } from "./BrandLogo"
import styles from "./footer.module.css"

/* Pending link: no real CV file exists yet. */
const CV_PENDING = "#cv-pendiente"

/**
 * Approved brief footer description. It condenses `PROFILE.summary` without
 * adding professional claims and is local because it is specific to this
 * composition.
 */
const BRIEF_DESCRIPTION =
  "Profesional del área TI con más de 4 años de experiencia en desarrollo web, soporte tecnológico y automatización de procesos."

const COPYRIGHT_YEAR = new Date().getFullYear()
const ROLE_CYCLE_MS = 3000
const ROLE_MOVE_MS = 240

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

/*
 * Tabler `copyright` (outline), inlined like the rest of the icons. It is sized
 * in `em` and sits on the text baseline so it scales with the copyright line.
 */
function CopyrightIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1.2em"
      height="1.2em"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: "inline-block", verticalAlign: "-0.22em" }}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
      <path d="M14 9.75a3.016 3.016 0 0 0 -4.163 .173a2.993 2.993 0 0 0 0 4.154a3.016 3.016 0 0 0 4.163 .173" />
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

function CvIcon() {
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
      <path d="M14 3v4a1 1 0 0 0 1 1h4" />
      <path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2" />
      <path d="M9 13h6" />
      <path d="M9 17h4" />
    </svg>
  )
}

interface FooterActionProps {
  href: string
  label: string
  icon: ReactNode
  external?: boolean
  pending?: boolean
  pendingTitle?: string
  pendingAriaLabel?: string
}

/*
 * Footer actions are native anchors on purpose. The shared Button enforces a
 * 44px control, B1/B2 corner and glow effects and the CRT click sequence; the
 * approved BIOS matrix is compact and uses the solid selection hover instead.
 */
function FooterAction({
  href,
  label,
  icon,
  external = false,
  pending = false,
  pendingTitle,
  pendingAriaLabel,
}: FooterActionProps) {
  return (
    <a
      className={styles.action}
      href={href}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      {...(pending
        ? {
            "data-pending": "true",
            title: pendingTitle,
            "aria-label": pendingAriaLabel,
          }
        : {})}
    >
      {icon}
      <span>{label}</span>
    </a>
  )
}

/**
 * BIOS-style role selector.
 *
 * A single absolutely positioned rectangle moves through the three rows. The
 * text switches to the inverse surface when the rectangle arrives, while the
 * ignition is a short brightness-only flicker. Timers stop under reduced
 * motion and are cleared on unmount.
 */
function RoleSelector() {
  const roles = PROFILE.identity.roles
  const reducedMotion = useReducedMotion()
  const wrapRef = useRef<HTMLDivElement>(null)
  const highlightRef = useRef<HTMLSpanElement>(null)
  const itemRefs = useRef<Array<HTMLLIElement | null>>([])
  const activeRef = useRef(0)
  const cycleTimer = useRef<number | null>(null)
  const textTimer = useRef<number | null>(null)
  const [activeIndex, setActiveIndex] = useState<number | null>(0)

  useEffect(() => {
    const wrap = wrapRef.current
    const highlight = highlightRef.current
    const items = itemRefs.current.filter(
      (item): item is HTMLLIElement => item !== null,
    )

    if (!wrap || !highlight || items.length === 0) return

    let cancelled = false

    const clearTimers = () => {
      if (cycleTimer.current !== null) {
        window.clearTimeout(cycleTimer.current)
        cycleTimer.current = null
      }

      if (textTimer.current !== null) {
        window.clearTimeout(textTimer.current)
        textTimer.current = null
      }
    }

    const reposition = (index: number) => {
      const item = items[index]
      if (!item) return

      const wrapRect = wrap.getBoundingClientRect()
      const itemRect = item.getBoundingClientRect()

      highlight.style.height = `${itemRect.height}px`
      highlight.style.transform = `translateY(${itemRect.top - wrapRect.top}px)`
    }

    const position = (index: number, ignite: boolean, textDelay = 0) => {
      reposition(index)

      if (textTimer.current !== null) {
        window.clearTimeout(textTimer.current)
        textTimer.current = null
      }

      if (textDelay > 0) {
        setActiveIndex(null)
        textTimer.current = window.setTimeout(() => {
          setActiveIndex(index)
          textTimer.current = null
        }, textDelay)
      } else {
        setActiveIndex(index)
      }

      highlight.style.animationDelay = `${textDelay}ms`

      if (ignite && !reducedMotion) {
        highlight.removeAttribute("data-igniting")
        void highlight.offsetWidth
        highlight.setAttribute("data-igniting", "true")
      } else {
        highlight.removeAttribute("data-igniting")
      }
    }

    const schedule = (delay: number) => {
      if (cycleTimer.current !== null) {
        window.clearTimeout(cycleTimer.current)
      }

      cycleTimer.current = window.setTimeout(() => {
        if (cancelled) return

        const next = (activeRef.current + 1) % items.length
        activeRef.current = next
        position(next, true, ROLE_MOVE_MS)
        schedule(ROLE_CYCLE_MS)
      }, delay)
    }

    const handleResize = () => reposition(activeRef.current)
    window.addEventListener("resize", handleResize)

    if (reducedMotion) {
      position(activeRef.current, false)
    } else {
      position(activeRef.current, true)
      schedule(ROLE_CYCLE_MS)
    }

    return () => {
      cancelled = true
      clearTimers()
      window.removeEventListener("resize", handleResize)
    }
  }, [reducedMotion])

  return (
    <div className={styles.roleWrap} data-footer-roles ref={wrapRef}>
      <span
        className={styles.roleHighlight}
        data-role-highlight
        aria-hidden="true"
        ref={highlightRef}
      />

      <ul className={styles.roleList} data-role-list>
        {roles.map((role, index) => (
          <li
            key={role}
            data-role-item
            data-active={activeIndex === index ? "true" : undefined}
            ref={(node) => {
              itemRefs.current[index] = node
            }}
          >
            <span className={styles.roleCur} aria-hidden="true">
              ›
            </span>
            <span className={styles.roleIndex}>
              {String(index + 1).padStart(2, "0")}
            </span>
            {role}
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * Approved BIOS / System Setup footer.
 *
 * The three-cell window, compact action matrix and bottom copyright bar mirror
 * `temp/previews/footer_v7_refined.html`. Contact provides the bottom spacing
 * that separates the page content from this closing window.
 */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.bios}>
          <div className={styles.bar}>
            <span className={styles.barTitle}>
              <span className={styles.barDot} aria-hidden="true" />
              VFH SETUP UTILITY
            </span>
            <span className={styles.barMeta}>v3.0</span>
          </div>

          <div className={styles.main}>
            <div className={`${styles.cell} ${styles.identity}`}>
              <div className={styles.brand}>
                <span className={styles.logo} aria-hidden="true">
                  <BrandLogo size="footer" />
                </span>
                <span className={styles.name}>{PROFILE.identity.name}</span>
              </div>

              <p className={styles.description}>{BRIEF_DESCRIPTION}</p>
            </div>

            <div className={`${styles.cell} ${styles.rolesCell}`}>
              <RoleSelector />
            </div>

            <div className={styles.cell}>
              <div className={styles.actionGrid}>
                <FooterAction
                  href={PROFILE.links.github}
                  label="GitHub"
                  icon={<GitHubIcon />}
                  external
                />
                <FooterAction
                  href={PROFILE.links.linkedin}
                  label="LinkedIn"
                  icon={<LinkedInIcon />}
                  external
                />
                <FooterAction
                  href={`mailto:${PROFILE.links.email}`}
                  label="Email"
                  icon={<MailIcon />}
                />
                <FooterAction
                  href={CV_PENDING}
                  label="CV"
                  icon={<CvIcon />}
                  pending
                  pendingTitle="CV — archivo pendiente"
                  pendingAriaLabel="CV (archivo pendiente)"
                />
              </div>
            </div>
          </div>

          <div className={styles.status}>
            <p className={styles.copyright}>
              <span suppressHydrationWarning>
                <CopyrightIcon /> {COPYRIGHT_YEAR} {PROFILE.identity.name} - Todos los derechos reservados
              </span>{" "}
              <span className={styles.attribution}>
                Inspirado en el tema{" "}
                <a
                  className={styles.attributionLink}
                  href="https://catppuccin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Catppuccin
                </a>
                .
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
