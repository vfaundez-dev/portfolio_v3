import { PROJECT_CATEGORIES } from "@/data/project-categories"
import type { ProjectCategoryId } from "@/data/project-categories"
import type { Project } from "@/data/projects"
import { ImageLightbox } from "@/components/ui/image-lightbox"

import styles from "./project-card.module.css"

interface ProjectCardProps {
  project: Project
}

function TerminalIcon() {
  return (
    <svg
      className={styles.termIcon}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M8 9l3 3l-3 3" />
      <path d="M13 15h3" />
      <rect x="3" y="4" width="18" height="16" rx="2" />
    </svg>
  )
}

function MinimizeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M5 12h14" />
    </svg>
  )
}

function MaximizeIcon() {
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
      <rect x="5" y="5" width="14" height="14" rx="1" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  )
}

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M12 17.75l-6.172 3.245l1.179-6.873l-5-4.867l6.9-1l3.086-6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873z" />
    </svg>
  )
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

function DemoIcon() {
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
      <path d="M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6" />
      <path d="M11 13l9 -9" />
      <path d="M15 4h5v5" />
    </svg>
  )
}

function categoryLabel(category: ProjectCategoryId) {
  const match = PROJECT_CATEGORIES.find((item) => item.id === category)

  return match?.label ?? category
}

function TerminalBar({ slug }: { slug: string }) {
  return (
    <div className={styles.termBar}>
      <span className={styles.termLabel}>
        <TerminalIcon />
        <span className={styles.termPath}>{`vfh@dev: ~/proyectos/${slug}`}</span>
      </span>

      <span className={styles.windowControls} aria-hidden="true">
        <span className={styles.windowControl}>
          <MinimizeIcon />
        </span>
        <span className={`${styles.windowControl} ${styles.windowControlMid}`}>
          <MaximizeIcon />
        </span>
        <span className={`${styles.windowControl} ${styles.windowControlClose}`}>
          <CloseIcon />
        </span>
      </span>
    </div>
  )
}

interface CardActionProps {
  kind: "github" | "demo"
  href: string | null
  projectTitle: string
}

function CardAction({ kind, href, projectTitle }: CardActionProps) {
  const isGithub = kind === "github"
  const label = isGithub ? "GitHub" : "Demo"
  const accessibleName = href
    ? `${label} de ${projectTitle} (nueva pestaña)`
    : `${label} de ${projectTitle} (no disponible)`

  const className = [
    styles.action,
    isGithub ? styles.actionGhost : styles.actionPrimary,
  ].join(" ")

  const content = (
    <>
      {isGithub ? <GitHubIcon /> : null}
      <span>{label}</span>
      {isGithub ? null : <DemoIcon />}
    </>
  )

  if (href) {
    return (
      <a
        className={className}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={accessibleName}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      type="button"
      className={className}
      disabled
      title="Enlace no disponible"
      aria-label={accessibleName}
    >
      {content}
    </button>
  )
}

export function ProjectCard({ project }: ProjectCardProps) {
  const titleId = `project-${project.id}-title`

  return (
    <div className={styles.shell}>
      <article className={styles.card} aria-labelledby={titleId}>
        <TerminalBar slug={project.id} />

        <div className={styles.crt}>
          <div className={styles.bezel}>
            <div className={styles.screen}>
              <div className={styles.media}>
                {project.image ? (
                  <ImageLightbox
                    src={project.image.src}
                    alt={project.image.alt}
                    label={project.title}
                    triggerClassName={styles.zoomTrigger}
                  >
                    <img
                      className={styles.shot}
                      src={project.image.thumbnail ?? project.image.src}
                      alt={project.image.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </ImageLightbox>
                ) : null}
              </div>

              <div className={styles.badges}>
                {project.featured ? (
                  <span
                    className={styles.star}
                    role="img"
                    aria-label="Proyecto destacado"
                    title="Destacado"
                  >
                    <StarIcon />
                  </span>
                ) : null}

                <span className={styles.category}>
                  {categoryLabel(project.category)}
                </span>
              </div>

              <span className={styles.led} aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className={styles.body}>
          <h3 id={titleId} className={styles.title}>
            <span className={styles.titleTextWrap}>
              <span
                className={`${styles.titleMark} ${styles.titleMarkLeft}`}
                aria-hidden="true"
              >
                <span className={styles.titleMarkGlyph} />
              </span>
              <span className={styles.titleText}>{project.title}</span>
              <span
                className={`${styles.titleMark} ${styles.titleMarkRight}`}
                aria-hidden="true"
              >
                <span className={styles.titleMarkGlyph} />
              </span>
            </span>
          </h3>

          <div className={styles.description}>
            <p className={styles.descriptionText}>
              <span className={styles.infoTag} aria-hidden="true" />
              {project.description}
            </p>
          </div>
        </div>

        <ul
          className={styles.technologies}
          role="list"
          aria-label="Tecnologías"
        >
          {project.technologies.map((technology, index) => (
            <li className={styles.technology} key={technology}>
              {index}:{technology}
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <CardAction
            kind="github"
            href={project.links.github}
            projectTitle={project.title}
          />
          <CardAction
            kind="demo"
            href={project.links.demo}
            projectTitle={project.title}
          />
        </div>
      </article>
    </div>
  )
}
