import { PROJECTS } from "@/data/projects"

import { ProjectCard } from "./ProjectCard"
import styles from "./projects.module.css"

/**
 * Projects section.
 *
 * Uses the approved Projects preview composition: Profile-style heading,
 * a short section intro and a responsive card grid. The collection order in
 * `PROJECTS` is the display order.
 */
export function Projects() {
  return (
    <section
      id="proyectos"
      aria-labelledby="proyectos-title"
      className={styles.section}
    >
      <div className={styles.inner}>
        <div className={styles.divider}>
          <span className={styles.tag}>[ PROYECTOS ]</span>
          <span className={styles.rule} aria-hidden="true" />
        </div>

        <h2 id="proyectos-title" tabIndex={-1} className={styles.title}>
          Proyectos
        </h2>

        <p className={styles.intro}>
          Una selección de proyectos que combinan desarrollo web,
          automatización de procesos y soporte técnico. Cada pieza reúne el
          contexto, la solución y las herramientas utilizadas.
        </p>

        <div className={styles.grid}>
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
