/**
 * Pantalla temporal de inicialización.
 *
 * No representa el diseño definitivo del portfolio: solo confirma que la
 * estructura del proyecto está operativa. Se eliminará cuando comience el
 * desarrollo de las secciones reales.
 */
function CodeIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-10"
    >
      <path d="m8 6-6 6 6 6" />
      <path d="m16 6 6 6-6 6" />
      <path d="M14 4 10 20" />
    </svg>
  )
}

export default function App() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 px-6 text-center">
      <CodeIcon />

      <div className="flex flex-col gap-2">
        <h1 className="font-mono text-2xl font-semibold tracking-[0.18em] sm:text-3xl">
          VFH PORTFOLIO v3
        </h1>
        <p className="font-mono text-xs tracking-[0.3em] opacity-60">
          PROJECT INITIALIZED
        </p>
      </div>
    </main>
  )
}
