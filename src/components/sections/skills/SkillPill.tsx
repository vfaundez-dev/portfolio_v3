import type { SkillFallbackIcon, SkillTechnology } from "@/data/skills"

import styles from "./skills.module.css"

/**
 * Tabler Icons (24 px) used when no SVGL logo exists for a technology.
 * Paths are copied from the approved preview to keep visual parity.
 */
const FALLBACK_PATHS: Record<SkillFallbackIcon, string[]> = {
  server: [
    "M3 7a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v2a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-2",
    "M3 15a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v2a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3l0 -2",
    "M7 8l0 .01",
    "M7 16l0 .01",
  ],
  code: ["M7 8l-4 4l4 4", "M17 8l4 4l-4 4", "M14 4l-4 16"],
  palette: [
    "M12 21a9 9 0 0 1 0 -18c4.97 0 9 3.582 9 8c0 1.06 -.474 2.078 -1.318 2.828c-.844 .75 -1.989 1.172 -3.182 1.172h-2.5a2 2 0 0 0 -1 3.75a1.3 1.3 0 0 1 -1 2.25",
    "M7.5 10.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
    "M11.5 7.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
    "M15.5 10.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
  ],
  database: [
    "M4 6a8 3 0 1 0 16 0a8 3 0 1 0 -16 0",
    "M4 6v6a8 3 0 0 0 16 0v-6",
    "M4 12v6a8 3 0 0 0 16 0v-6",
  ],
  api: [
    "M4 13h5",
    "M12 16v-8h3a2 2 0 0 1 2 2v1a2 2 0 0 1 -2 2h-3",
    "M20 8v8",
    "M9 16v-5.5a2.5 2.5 0 0 0 -5 0v5.5",
  ],
  robot: [
    "M6 6a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -4",
    "M12 2v2",
    "M9 12v9",
    "M15 12v9",
    "M5 16l4 -2",
    "M15 14l4 2",
    "M9 18h6",
    "M10 8v.01",
    "M14 8v.01",
  ],
  bolt: ["M13 3l0 7l6 0l-8 11l0 -7l-6 0l8 -11"],
  "chart-bar": [
    "M3 13a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -6",
    "M15 9a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -10",
    "M9 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -14",
    "M4 20h14",
  ],
  "chart-line": [
    "M3 3v18h18",
    "M20 18v3",
    "M16 16v5",
    "M12 13v8",
    "M8 16v5",
    "M3 11c6 0 5 -5 9 -5s3 5 9 5",
  ],
  ticket: [
    "M15 5l0 2",
    "M15 11l0 2",
    "M15 17l0 2",
    "M5 5h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-3a2 2 0 0 0 0 -4v-3a2 2 0 0 1 2 -2",
  ],
  lifebuoy: [
    "M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0",
    "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",
    "M15 15l3.35 3.35",
    "M9 15l-3.35 3.35",
    "M5.65 5.65l3.35 3.35",
    "M18.35 5.65l-3.35 3.35",
  ],
  "screen-share": [
    "M21 12v3a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1v-10a1 1 0 0 1 1 -1h9",
    "M7 20l10 0",
    "M9 16l0 4",
    "M15 16l0 4",
    "M17 4h4v4",
    "M16 9l5 -5",
  ],
  devices: [
    "M13 9a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-6a1 1 0 0 1 -1 -1v-10",
    "M18 8v-3a1 1 0 0 0 -1 -1h-13a1 1 0 0 0 -1 1v12a1 1 0 0 0 1 1h9",
    "M16 9h2",
  ],
}

interface SkillPillProps {
  technology: SkillTechnology
}

/**
 * Vite inlines small SVGs as `data:` URLs and leaves `{` and `}` unencoded, which
 * is not a valid URL (the OpenCode logo carries an inline `<style>` block). The
 * braces are percent-encoded here; other sources are returned unchanged.
 */
function safeImageSrc(src: string) {
  return src.startsWith("data:")
    ? src.replace(/\{/g, "%7B").replace(/\}/g, "%7D")
    : src
}

/**
 * Informational technology pill.
 *
 * Renders the local SVGL logo (dual light/dark variants when available) or a
 * Tabler fallback icon. It is not interactive, so it adds no tab stops.
 */
export function SkillPill({ technology }: SkillPillProps) {
  const { name, icon } = technology

  return (
    <span className={styles.pill}>
      {icon.kind === "logo" ? (
        <span
          className={[
            styles.pillIcon,
            icon.wordmark ? styles.pillIconWordmark : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <img
            className={[styles.logo, icon.dark ? styles.logoLight : ""]
              .filter(Boolean)
              .join(" ")}
            src={safeImageSrc(icon.light)}
            alt=""
            draggable={false}
            decoding="async"
          />
          {icon.dark ? (
            <img
              className={`${styles.logo} ${styles.logoDark}`}
              src={safeImageSrc(icon.dark)}
              alt=""
              draggable={false}
              decoding="async"
            />
          ) : null}
        </span>
      ) : (
        <span className={`${styles.pillIcon} ${styles.pillFallback}`}>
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
            {FALLBACK_PATHS[icon.icon].map((path) => (
              <path key={path} d={path} />
            ))}
          </svg>
        </span>
      )}

      <span className={styles.pillText}>{name}</span>
    </span>
  )
}
