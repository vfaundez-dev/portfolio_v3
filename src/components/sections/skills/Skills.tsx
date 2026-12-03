import type { CSSProperties } from "react"

import {
  SKILLS,
  type SkillCategory,
  type SkillCategoryId,
} from "@/data/skills"

import { SkillPill } from "./SkillPill"
import styles from "./skills.module.css"

const CATEGORIES = Object.entries(SKILLS) as [
  SkillCategoryId,
  SkillCategory,
][]

interface CategoryRowProps {
  id: SkillCategoryId
  category: SkillCategory
  index: number
}

/**
 * Terminal-style category row: prompt, index, category name with accent suffix
 * and technology count, followed by the category pills.
 */
function CategoryRow({ id, category, index }: CategoryRowProps) {
  const headingId = `cat-${id}`

  return (
    <div
      className={styles.row}
      style={{ "--cat": `var(--${category.accent})` } as CSSProperties}
    >
      <div className={styles.label}>
        <span className={styles.prompt} aria-hidden="true">
          &gt;
        </span>
        <span className={styles.index} aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 id={headingId} className={styles.name}>
          {category.name}
          <span className={styles.suffix} aria-hidden="true">
            /
          </span>
        </h3>
        <span className={styles.count} aria-hidden="true">
          {category.technologies.length}
        </span>
      </div>

      <ul className={styles.list} role="list" aria-labelledby={headingId}>
        {category.technologies.map((technology) => (
          <li key={technology.name} className={styles.tech}>
            <SkillPill technology={technology} />
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * Skills section.
 *
 * Approved Design 01B (Terminal): one row per category, with the category and
 * its technologies grouped together. `SKILLS` insertion order is the display
 * order; the index and the technology count are derived at render.
 */
export function Skills() {
  return (
    <section
      id="habilidades"
      aria-labelledby="habilidades-title"
      className={styles.section}
    >
      <div className={styles.inner}>
        <div className={styles.divider}>
          <span className={styles.tag}>[ HABILIDADES ]</span>
          <span className={styles.rule} aria-hidden="true" />
        </div>

        <h2 id="habilidades-title" tabIndex={-1} className={styles.title}>
          Habilidades
        </h2>

        <p className={styles.intro}>
          Nueve categorías independientes. Cada categoría reúne directamente
          sus tecnologías.
        </p>

        <div className={styles.rows}>
          {CATEGORIES.map(([id, category], index) => (
            <CategoryRow key={id} id={id} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
