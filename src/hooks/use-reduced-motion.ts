import { useEffect, useState } from "react"

const QUERY = "(prefers-reduced-motion: reduce)"

function getInitialPreference() {
  return typeof window !== "undefined"
    ? window.matchMedia(QUERY).matches
    : false
}

/**
 * Shared reduced-motion preference for the Hero's animated modules.
 *
 * The CSS handles the visual fallbacks; this hook is only needed by the
 * JavaScript-driven role rotation and terminal sequence.
 */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(getInitialPreference)

  useEffect(() => {
    const query = window.matchMedia(QUERY)
    const sync = () => setReduced(query.matches)

    sync()
    query.addEventListener("change", sync)

    return () => query.removeEventListener("change", sync)
  }, [])

  return reduced
}
