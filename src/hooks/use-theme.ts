import { useLayoutEffect, useState } from "react"

export type Theme = "dark" | "light"

function readInitialTheme(): Theme {
  if (typeof document === "undefined") return "dark"

  return document.documentElement.classList.contains("light") ? "light" : "dark"
}

/**
 * Tema oficial del portfolio: Frappé (dark) y Latte (light).
 *
 * No existe todavía un proveedor global en la aplicación, así que este hook
 * usa la convención real de `globals.css`: las clases `dark` y `light` en
 * `<html>`. Cuando se integre la landing, este estado debe elevarse a un
 * proveedor compartido para que todos los componentes lean la misma fuente.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readInitialTheme)

  useLayoutEffect(() => {
    const root = document.documentElement

    root.classList.toggle("dark", theme === "dark")
    root.classList.toggle("light", theme === "light")
  }, [theme])

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"))
  }

  return { theme, setTheme, toggleTheme }
}
