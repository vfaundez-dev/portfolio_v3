import { Navbar } from "@/components/layout/Navbar"
import { NAVBAR_SECTIONS } from "@/components/layout/navbar-sections"
import { Hero } from "@/components/sections/hero/Hero"
import { Profile } from "@/components/sections/profile/Profile"
import { Projects } from "@/components/sections/projects/Projects"
import { Skills } from "@/components/sections/skills/Skills"
import { useTheme } from "@/hooks/use-theme"

function capitalize(label: string) {
  return label.charAt(0).toUpperCase() + label.slice(1)
}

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
            '"JetBrains Mono", ui-monospace, Menlo, Consolas, monospace',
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
            ) : (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-title`}
                className="flex min-h-svh scroll-mt-[calc(96px+env(safe-area-inset-top,0px))] items-start px-6 pt-8"
              >
                <h2
                  id={`${section.id}-title`}
                  tabIndex={-1}
                  className="text-3xl font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                >
                  {capitalize(section.label)}
                </h2>
              </section>
            ),
        )}
      </main>
    </>
  )
}
