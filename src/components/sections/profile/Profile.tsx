import { EXPERIENCES } from "@/data/experience"
import { PROFILE } from "@/data/profile"

import { ExperienceTimeline } from "./ExperienceTimeline"
import { ProfileCard } from "./ProfileCard"
import { ProfileStats } from "./ProfileStats"
import { ProfileSummary } from "./ProfileSummary"
import styles from "./profile.module.css"

interface AreaHeadingProps {
  index: string
  id: string
  title: string
}

function AreaHeading({ index, id, title }: AreaHeadingProps) {
  return (
    <div className={styles.areaHead}>
      <span className={styles.areaIndex} aria-hidden="true">
        {index}
      </span>
      <h3 id={id} className={styles.areaTitle}>
        {title}
      </h3>
    </div>
  )
}

export function Profile() {
  return (
    <section
      id="perfil"
      aria-labelledby="perfil-title"
      className={styles.section}
    >
      <div className={styles.inner}>
        <div className={styles.divider}>
          <span className={styles.tag}>[ PERFIL ]</span>
          <span className={styles.rule} aria-hidden="true" />
        </div>

        <h2 id="perfil-title" tabIndex={-1} className={styles.title}>
          Sobre mí
        </h2>

        <div className={styles.grid}>
          <div className={styles.left}>
            <ProfileCard
              identity={PROFILE.identity}
              details={PROFILE.details}
              services={PROFILE.services}
              lookingFor={PROFILE.lookingFor}
              links={PROFILE.links}
            />
          </div>

          <div className={styles.right}>
            <section
              className={styles.area}
              aria-labelledby="perfil-resumen-title"
            >
              <AreaHeading
                index="01"
                id="perfil-resumen-title"
                title={PROFILE.summary.title}
              />
              <ProfileSummary summary={PROFILE.summary} />
            </section>

            <section
              className={styles.area}
              aria-labelledby="perfil-estadisticas-title"
            >
              <AreaHeading
                index="02"
                id="perfil-estadisticas-title"
                title="Estadísticas"
              />
              <ProfileStats stats={PROFILE.stats} />
            </section>

            <section
              className={styles.area}
              aria-labelledby="perfil-trayectoria-title"
            >
              <AreaHeading
                index="03"
                id="perfil-trayectoria-title"
                title="Trayectoria"
              />
              <ExperienceTimeline experiences={EXPERIENCES} />
            </section>
          </div>
        </div>
      </div>
    </section>
  )
}
