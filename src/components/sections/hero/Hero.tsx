import { Badge } from "@/components/ui/badge"
import { ButtonLink } from "@/components/ui/button-link"
import { PROFILE } from "@/data/profile"

import { ProgrammerCat } from "./ProgrammerCat"
import { RoleModule } from "./RoleModule"
import styles from "./hero.module.css"

const NAME = PROFILE.identity.name

function ArrowIcon() {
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
      <path d="M5 12h.5m3 0h1.5m3 0h6" />
      <path d="M15 16l4 -4" />
      <path d="M15 8l4 4" />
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

/**
 * Approved Hero composition.
 *
 * The section owns the page container and the two-column composition. The
 * Navbar remains untouched above it; the main offset already clears the fixed
 * header. No artificial min-height is applied: the Hero keeps its content
 * height plus the approved page padding.
 */
export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="inicio-title"
      className={styles.hero}
    >
      <div className={styles.grid}>
        <div className={styles.intro}>
          <div className={styles.badgeWrap}>
            <Badge variant="live" className={styles.heroBadge}>
              Disponible para proyectos
            </Badge>
          </div>

          <h1
            id="inicio-title"
            tabIndex={-1}
            className={styles.title}
            aria-label={`Hola, soy ${NAME}`}
          >
            <span className={styles.greeting}>Hola, soy</span>
            <span className={styles.g3} data-text={NAME}>
              {NAME}
            </span>
          </h1>

          <RoleModule />

          <p className={styles.description}>
            Me apasiona entender cómo funcionan las cosas y encontrar formas de
            mejorarlas. Por eso, he forjado experiencia en desarrollo web,
            soporte TI y automatización de procesos, buscando siempre resolver
            problemas y simplificar el trabajo diario.
          </p>

          <div className={styles.actions}>
            <ButtonLink
              href="#proyectos"
              variant="primary"
              icon={<ArrowIcon />}
              iconPosition="end"
            >
              Ver proyectos
            </ButtonLink>

            <ButtonLink href="#contacto" variant="secondary">
              Contáctame
            </ButtonLink>

            <ButtonLink
              href={PROFILE.links.cv}
              target="_blank"
              rel="noopener noreferrer"
              variant="highlight"
              icon={<DownloadIcon />}
              iconPosition="end"
            >
              Descargar CV
            </ButtonLink>
          </div>

          <div className={styles.metrics}>
            <div className={styles.blueprint} aria-hidden="true" />
            <ul className={styles.stats}>
              <li>
                <span className={styles.statValue}>+4</span>
                <span className={styles.statLabel}>Años de Experiencia</span>
              </li>
              <li>
                <span className={styles.statValue}>+10</span>
                <span className={styles.statLabel}>Proyectos profesionales</span>
              </li>
              <li>
                <span
                  className={`${styles.statValue} ${styles.statValueIcon}`}
                >
                  <span
                    className={styles.statIcon}
                    role="img"
                    aria-label="Infinito"
                  />
                </span>
                <span className={styles.statLabel}>Cafés Consumidos</span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.visualColumn}>
          <ProgrammerCat />
        </div>
      </div>
    </section>
  )
}
