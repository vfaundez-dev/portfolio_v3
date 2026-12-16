import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { NAVBAR_SECTIONS } from "@/components/layout/navbar-sections"
import { Contact } from "@/components/sections/contact/Contact"
import { Hero } from "@/components/sections/hero/Hero"
import { Profile } from "@/components/sections/profile/Profile"
import { Projects } from "@/components/sections/projects/Projects"
import { Skills } from "@/components/sections/skills/Skills"
import { StructuredData } from "@/components/seo/StructuredData"
import { useTheme } from "@/hooks/use-theme"

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      <a
        href="#contenido"
        className="sr-only font-mono focus:not-sr-only focus:fixed focus:top-[calc(84px+env(safe-area-inset-top,0px))] focus:left-3 focus:z-[60] focus:rounded-lg focus:border focus:border-brand focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-foreground focus:outline-none focus:ring-2 focus:ring-brand"
      >
        Saltar al contenido
      </a>

      <div className="site-background" aria-hidden="true" />

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main
        id="contenido"
        tabIndex={-1}
        className="relative z-10 pt-[calc(96px+env(safe-area-inset-top,0px))]"
        style={{
          fontFamily:
            '"JetBrains Mono", "JetBrains Mono Fallback", ui-monospace, Menlo, Consolas, monospace',
        }}
      >
        <Hero />

        {NAVBAR_SECTIONS.filter((section) => section.id !== "inicio").map(
          (section) =>
            section.id === "perfil" ? (
              <Profile key={section.id} />
            ) : section.id === "proyectos" ? (
              <Projects key={section.id} />
            ) : section.id === "habilidades" ? (
              <Skills key={section.id} />
            ) : section.id === "contacto" ? (
              <Contact key={section.id} />
            ) : null,
        )}
      </main>

      <Footer />

      <StructuredData />
    </>
  )
}
