import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react"

import { Spin } from "@/components/ui/spin"
import type { Theme } from "@/hooks/use-theme"

import { NAVBAR_SECTIONS, type NavbarSectionId } from "./navbar-sections"
import styles from "./navbar.module.css"

const MOBILE_QUERY = "(max-width: 860px)"
const NAVBAR_SCROLL_THRESHOLD = 8
const BACK_TO_TOP_THRESHOLD = 320

/**
 * Scrollspy.
 *
 * `SPY_LINE` es la línea de activación, medida desde el borde superior de la
 * ventana. Queda por debajo de la navbar fija (74 px) y por encima del punto
 * donde aterriza un ancla (`scroll-mt` de 96 px), de modo que el enlace
 * pulsado sigue siendo el activo al terminar el desplazamiento.
 */
const SPY_LINE = 120
/** Altura de la banda que observa IntersectionObserver alrededor de `SPY_LINE`. */
const SPY_BAND_HEIGHT = 48
/** Margen de tolerancia al comparar la posición de scroll con la del destino. */
const SCROLL_ARRIVAL_TOLERANCE = 2
/** Teclas que desplazan la página y, por tanto, cancelan un scroll suave. */
const SCROLL_KEYS = new Set([
  "ArrowUp",
  "ArrowDown",
  "PageUp",
  "PageDown",
  "Home",
  "End",
  " ",
])

interface NavigationLock {
  id: NavbarSectionId
  /** Posición de scroll que el navegador alcanzará al llegar al destino. */
  targetY: number
  /** Menor distancia observada al destino; detecta desplazamientos ajenos. */
  lastDistance: number
}

interface SectionTarget {
  id: NavbarSectionId
  element: HTMLElement
}

function getIsMobile() {
  return typeof window !== "undefined"
    ? window.matchMedia(MOBILE_QUERY).matches
    : false
}

function getInitialScrolled() {
  return (
    typeof window !== "undefined" &&
    window.scrollY > NAVBAR_SCROLL_THRESHOLD
  )
}

function getInitialShowBackToTop() {
  return (
    typeof window !== "undefined" &&
    window.scrollY > BACK_TO_TOP_THRESHOLD
  )
}

function readSectionFromHash(): NavbarSectionId | null {
  if (typeof window === "undefined") return null

  const hash = window.location.hash.slice(1)
  return NAVBAR_SECTIONS.find((section) => section.id === hash)?.id ?? null
}

function getSectionTargets(): SectionTarget[] {
  return NAVBAR_SECTIONS.flatMap((section) => {
    const element = document.getElementById(section.id)
    return element ? [{ id: section.id, element }] : []
  })
}

function getMaxScrollY() {
  return Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight,
  )
}

/** Posición de scroll a la que el navegador lleva una sección (respeta `scroll-mt`). */
function getSectionTargetY(element: HTMLElement) {
  const scrollMarginTop =
    Number.parseFloat(getComputedStyle(element).scrollMarginTop) || 0
  const idealY =
    element.getBoundingClientRect().top + window.scrollY - scrollMarginTop

  return Math.max(0, Math.min(idealY, getMaxScrollY()))
}

function isAtPageBottom() {
  return (
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - 2
  )
}

interface NavbarProps {
  theme: Theme
  onToggleTheme: () => void
}

interface BackToTopProps {
  visible: boolean
}

function BackToTop({ visible }: BackToTopProps) {
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches

    // Al volver arriba el botón se oculta y pasa a `inert`. Si conserva el foco,
    // Chrome cancela el desplazamiento suave a mitad de camino.
    event.currentTarget.blur()

    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    })
  }

  const className = [styles.backToTop, visible ? "" : styles.backToTopHidden]
    .filter(Boolean)
    .join(" ")

  return (
    <button
      className={className}
      type="button"
      aria-label="Volver al inicio"
      title="Volver al inicio"
      aria-hidden={!visible}
      inert={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={handleClick}
    >
      <svg
        className={styles.backToTopIcon}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
        <path d="M7 11l5 -5l5 5" />
        <path d="M7 17l5 -5l5 5" />
      </svg>
    </button>
  )
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [activeId, setActiveId] = useState<NavbarSectionId>(
    () => readSectionFromHash() ?? "inicio",
  )
  const [isMobile, setIsMobile] = useState(getIsMobile)
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuAnimated, setMenuAnimated] = useState(false)
  const [isScrolled, setIsScrolled] = useState(getInitialScrolled)
  const [showBackToTop, setShowBackToTop] = useState(
    getInitialShowBackToTop,
  )
  const headerRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const navigationLockRef = useRef<NavigationLock | null>(null)

  const isDark = theme === "dark"
  // Nombre accesible estable = estado actual; `aria-pressed` completa la información.
  const themeName = isDark ? "Tema oscuro" : "Tema claro"
  // Tooltip de ratón = acción que se ejecutará al pulsar.
  const themeAction = isDark
    ? "Cambiar a tema claro"
    : "Cambiar a tema oscuro"

  /**
   * Bloquea el scrollspy hasta que el navegador llegue al destino de un enlace.
   * Evita que, durante el desplazamiento suave, el enlace activo salte por las
   * secciones intermedias.
   */
  const lockNavigation = useCallback((sectionId: NavbarSectionId) => {
    const element = document.getElementById(sectionId)

    navigationLockRef.current = element
      ? {
          id: sectionId,
          targetY: getSectionTargetY(element),
          lastDistance: Number.POSITIVE_INFINITY,
        }
      : null
  }, [])

  useEffect(() => {
    const syncActiveSection = () => {
      const sectionId = readSectionFromHash()
      if (!sectionId) return

      // Atrás/adelante también desplazan: el scrollspy espera al destino.
      lockNavigation(sectionId)
      setActiveId(sectionId)
    }

    window.addEventListener("hashchange", syncActiveSection)
    return () => window.removeEventListener("hashchange", syncActiveSection)
  }, [lockNavigation])

  useEffect(() => {
    const mobileQuery = window.matchMedia(MOBILE_QUERY)

    const handleViewportChange = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches)
      setMenuAnimated(false)
      setMenuOpen(false)
    }

    mobileQuery.addEventListener("change", handleViewportChange)
    return () =>
      mobileQuery.removeEventListener("change", handleViewportChange)
  }, [])

  // Al abrir el menú móvil, el foco entra en el primer enlace. Sin esto, Tab
  // desde el botón saltaría al contenido porque el nav precede a las acciones
  // en el DOM. Escape sigue devolviendo el foco al botón.
  useEffect(() => {
    if (!isMobile || !menuOpen) return

    const frame = window.requestAnimationFrame(() => {
      const firstLink = headerRef.current?.querySelector<HTMLAnchorElement>(
        "#navbar-menu a",
      )
      firstLink?.focus({ preventScroll: true })
    })

    return () => window.cancelAnimationFrame(frame)
  }, [isMobile, menuOpen])

  useEffect(() => {
    if (!menuOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      ) {
        setMenuOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return

      setMenuOpen(false)
      menuButtonRef.current?.focus()
    }

    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [menuOpen])

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const nextScrolled = scrollY > NAVBAR_SCROLL_THRESHOLD
      const nextShowBackToTop = scrollY > BACK_TO_TOP_THRESHOLD

      setIsScrolled((current) =>
        current === nextScrolled ? current : nextScrolled,
      )
      setShowBackToTop((current) =>
        current === nextShowBackToTop ? current : nextShowBackToTop,
      )
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Scrollspy. La sección activa es la última cuyo borde superior ha cruzado
  // `SPY_LINE`. El observer avisa cuando una sección entra o sale de la banda
  // de activación; el cálculo posterior usa getBoundingClientRect (5 lecturas)
  // y sólo se ejecuta una vez por frame.
  useEffect(() => {
    const targets = getSectionTargets()
    if (targets.length === 0) return

    const lastId = targets[targets.length - 1].id
    let observer: IntersectionObserver | null = null
    let frame = 0
    let resizeFrame = 0
    let wasAtBottom = isAtPageBottom()

    const computeActiveId = (): NavbarSectionId => {
      const lock = navigationLockRef.current

      if (lock) {
        const arrived =
          Math.abs(window.scrollY - lock.targetY) <= SCROLL_ARRIVAL_TOLERANCE

        if (!arrived) return lock.id
        navigationLockRef.current = null
      }

      // Al final de la página la última sección siempre es la activa, aunque su
      // encabezado no llegue a cruzar la línea de activación.
      if (isAtPageBottom()) return lastId

      let activeId = targets[0].id

      for (const target of targets) {
        if (target.element.getBoundingClientRect().top > SPY_LINE) break
        activeId = target.id
      }

      return activeId
    }

    const syncActiveId = () => {
      const nextActiveId = computeActiveId()
      setActiveId((current) =>
        current === nextActiveId ? current : nextActiveId,
      )
    }

    const scheduleSync = () => {
      if (frame !== 0) return

      frame = window.requestAnimationFrame(() => {
        frame = 0
        syncActiveId()
      })
    }

    const createObserver = () => {
      observer?.disconnect()

      // Banda entre `SPY_LINE` y `SPY_LINE + SPY_BAND_HEIGHT`, en píxeles.
      const bottomMargin = Math.max(
        0,
        window.innerHeight - (SPY_LINE + SPY_BAND_HEIGHT),
      )

      observer = new IntersectionObserver(scheduleSync, {
        rootMargin: `-${SPY_LINE}px 0px -${bottomMargin}px 0px`,
        threshold: 0,
      })

      for (const target of targets) observer.observe(target.element)
    }

    const handleScroll = () => {
      const lock = navigationLockRef.current

      if (lock) {
        const distance = Math.abs(window.scrollY - lock.targetY)

        // La llegada al destino se comprueba aquí: los umbrales del observer no
        // bastan cuando el destino aterriza lejos de la banda de activación.
        if (distance > SCROLL_ARRIVAL_TOLERANCE) {
          if (distance > lock.lastDistance) {
            // La página se aleja del destino: el desplazamiento ya no es el del
            // enlace pulsado y el scrollspy recupera el control.
            navigationLockRef.current = null
            scheduleSync()
          } else {
            lock.lastDistance = distance
          }

          return
        }
      } else {
        const atBottom = isAtPageBottom()
        if (atBottom === wasAtBottom) return
        wasAtBottom = atBottom
      }

      scheduleSync()
    }

    const releaseNavigationLock = (event: Event) => {
      if (!navigationLockRef.current) return
      if (event instanceof KeyboardEvent && !SCROLL_KEYS.has(event.key)) return

      // Cualquier desplazamiento manual cancela el scroll suave del navegador,
      // así que el scrollspy recupera el control de inmediato.
      navigationLockRef.current = null
    }

    const handleResize = () => {
      if (resizeFrame !== 0) return

      resizeFrame = window.requestAnimationFrame(() => {
        resizeFrame = 0
        createObserver()
        scheduleSync()
      })
    }

    createObserver()
    scheduleSync()

    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("resize", handleResize)
    window.addEventListener("wheel", releaseNavigationLock, { passive: true })
    window.addEventListener("touchstart", releaseNavigationLock, {
      passive: true,
    })
    window.addEventListener("pointerdown", releaseNavigationLock, {
      passive: true,
    })
    window.addEventListener("keydown", releaseNavigationLock)

    return () => {
      observer?.disconnect()
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleResize)
      window.removeEventListener("wheel", releaseNavigationLock)
      window.removeEventListener("touchstart", releaseNavigationLock)
      window.removeEventListener("pointerdown", releaseNavigationLock)
      window.removeEventListener("keydown", releaseNavigationLock)
      if (frame !== 0) window.cancelAnimationFrame(frame)
      if (resizeFrame !== 0) window.cancelAnimationFrame(resizeFrame)
    }
  }, [])

  const handleNavigate = (sectionId: NavbarSectionId) => {
    const fromMenu = isMobile && menuOpen

    setActiveId(sectionId)
    lockNavigation(sectionId)
    setMenuOpen(false)

    if (!fromMenu) return

    // Al cerrar el menú, `<nav>` pasa a `inert` y el foco caería al `body`.
    // Se traslada al encabezado de destino en el frame siguiente, cuando React
    // ya aplicó `inert` y el navegador ya inició el desplazamiento del ancla.
    window.requestAnimationFrame(() => {
      const heading = document.getElementById(`${sectionId}-title`)
      heading?.focus({ preventScroll: true })
    })
  }

  const handleMenuToggle = () => {
    const willOpen = !menuOpen

    if (willOpen) setMenuAnimated(true)
    setMenuOpen(willOpen)
  }

  const headerClassName = [
    styles.navbar,
    isScrolled ? styles.scrolled : "",
    menuAnimated ? styles.menuAnimated : "",
    menuOpen ? styles.open : "",
  ]
    .filter(Boolean)
    .join(" ")

  return (
    <>
      <header ref={headerRef} className={headerClassName}>
        <a
          className={styles.logo}
          href="#inicio"
          aria-label="Inicio"
          onClick={() => handleNavigate("inicio")}
        >
          <span className={styles.logoMark}>
            <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
              <rect
                x="2"
                y="2"
                width="28"
                height="28"
                rx="6"
                fill="var(--brand)"
                stroke="none"
              />
              <path
                d="M13 11l-5 5 5 5M19 11l5 5-5 5"
                fill="none"
                stroke="var(--primary-foreground)"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </a>

        <nav
          className={styles.nav}
          id="navbar-menu"
          aria-label="Navegación principal"
          inert={isMobile && !menuOpen}
        >
          <ul className={styles.menu}>
            {NAVBAR_SECTIONS.map((section) => (
              <li key={section.id} className={styles.menuItem}>
                <a
                  className={styles.link}
                  href={`#${section.id}`}
                  aria-label={section.label}
                  aria-current={
                    activeId === section.id ? "location" : undefined
                  }
                  onClick={() => handleNavigate(section.id)}
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <Spin
            className={styles.themeToggle}
            toggled={isDark}
            onClick={onToggleTheme}
            aria-label={themeName}
            title={themeAction}
          />

          <button
            ref={menuButtonRef}
            className={styles.menuButton}
            type="button"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            aria-controls="navbar-menu"
            onClick={handleMenuToggle}
          >
            {/* IconGridDots · Tabler Icons (24 px) */}
            <svg
              className={styles.menuIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M4 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
              <path d="M11 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
              <path d="M18 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
              <path d="M4 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
              <path d="M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
              <path d="M18 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
              <path d="M4 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
              <path d="M11 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
              <path d="M18 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
            </svg>
            <svg
              className={styles.closeIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      </header>

      <BackToTop visible={showBackToTop} />
    </>
  )
}
