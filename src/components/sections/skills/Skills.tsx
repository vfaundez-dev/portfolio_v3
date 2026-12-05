import { useRef, useState } from "react"
import type { CSSProperties, KeyboardEvent } from "react"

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
  isActive: boolean
  onActivate: (index: number) => void
  onKeyDown: (event: KeyboardEvent<HTMLDivElement>, index: number) => void
  registerRow: (node: HTMLDivElement | null) => void
}

/**
 * Terminal-style category row: prompt, leading path slash, index and category
 * name with the active block cursor, followed by the category pills.
 */
function CategoryRow({
  id,
  category,
  index,
  isActive,
  onActivate,
  onKeyDown,
  registerRow,
}: CategoryRowProps) {
  const headingId = `cat-${id}`

  return (
    <div
      ref={registerRow}
      className={`${styles.row}${isActive ? ` ${styles.active}` : ""}`}
      style={{ "--cat": `var(--${category.accent})` } as CSSProperties}
      tabIndex={0}
      role="group"
      aria-labelledby={headingId}
      onMouseEnter={() => onActivate(index)}
      onFocus={() => onActivate(index)}
      onKeyDown={(event) => onKeyDown(event, index)}
    >
      <div className={styles.label}>
        <span className={styles.prompt} aria-hidden="true">
          &gt;
        </span>
        <span className={styles.slash} aria-hidden="true">
          /
        </span>
        <span className={styles.index} aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 id={headingId} className={styles.name}>
          {category.name}
          <span className={styles.cursor} aria-hidden="true" />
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
 * Approved Design 01B (Terminal) with the approved Vim statusline refinement:
 * one focusable row per category, keyboard navigation (j/k, arrows, Home/End)
 * and a statusline that mirrors the active category.
 */
export function Skills() {
  const [activeIndex, setActiveIndex] = useState(0)
  const rowRefs = useRef<Array<HTMLDivElement | null>>([])

  const activeCategory = CATEGORIES[activeIndex][1]

  function handleRowKeyDown(
    event: KeyboardEvent<HTMLDivElement>,
    index: number,
  ) {
    if (event.altKey || event.ctrlKey || event.metaKey) return

    let nextIndex: number | null = null

    switch (event.key) {
      case "ArrowDown":
      case "j":
        nextIndex = Math.min(index + 1, CATEGORIES.length - 1)
        break
      case "ArrowUp":
      case "k":
        nextIndex = Math.max(index - 1, 0)
        break
      case "Home":
        nextIndex = 0
        break
      case "End":
        nextIndex = CATEGORIES.length - 1
        break
      default:
        return
    }

    event.preventDefault()
    setActiveIndex(nextIndex)
    rowRefs.current[nextIndex]?.focus()
  }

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
            <CategoryRow
              key={id}
              id={id}
              category={category}
              index={index}
              isActive={index === activeIndex}
              onActivate={setActiveIndex}
              onKeyDown={handleRowKeyDown}
              registerRow={(node) => {
                rowRefs.current[index] = node
              }}
            />
          ))}
        </div>

        <div className={styles.status} aria-hidden="true">
          <span className={styles.statusMode}>NORMAL</span>
          <span className={styles.statusSep}>│</span>
          <span className={styles.statusIndex}>
            {String(activeIndex + 1).padStart(2, "0")}/
            {String(CATEGORIES.length).padStart(2, "0")}
          </span>
          <span className={styles.statusName}>{activeCategory.name}</span>
          <span className={styles.statusCount}>
            [{activeCategory.technologies.length}]
          </span>
          <span className={styles.statusSpacer} />
          <span className={styles.statusHint}>j/k · ↑/↓</span>
          <span className={styles.statusBlock} />
        </div>
      </div>
    </section>
  )
}
