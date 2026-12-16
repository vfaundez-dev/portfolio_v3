import { PROFILE } from "@/data/profile"

/*
 * Datos estructurados (JSON-LD) del sitio.
 *
 * Viven en un componente, y no en `index.html`, porque `Person.image` debe
 * apuntar al avatar con su URL real de build (`/assets/avatar_vfh_1-<hash>.webp`)
 * y Vite solo resuelve esa URL en los módulos importados. Se renderiza igual
 * en el prerender, así que el JSON-LD llega en el HTML inicial.
 *
 * El resto de propiedades es el mismo contenido que estaba en `index.html`.
 * Si cambian el título, la descripción o el dominio, mantenlos alineados con
 * las etiquetas Open Graph de `index.html`.
 */

const SITE_URL = "https://vfh-portfolio.netlify.app/"
const TITLE = "Vladimir Faundez | Soporte IT, Desarrollador Fullstack y RPA"
const DESCRIPTION =
  "Profesional TI con más de 4 años de experiencia en desarrollo web, soporte TI y automatización de procesos. Resuelvo problemas y simplifico el trabajo diario."

const avatarUrl = new URL(PROFILE.identity.avatar, SITE_URL).href

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}#website`,
      url: SITE_URL,
      name: "VFH Portfolio",
      inLanguage: "es",
      publisher: { "@id": `${SITE_URL}#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}#webpage`,
      url: SITE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "es",
      isPartOf: { "@id": `${SITE_URL}#website` },
      mainEntity: { "@id": `${SITE_URL}#person` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${SITE_URL}og-image.png`,
        width: 1200,
        height: 630,
      },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}#person`,
      name: "Vladimir Faundez",
      url: SITE_URL,
      jobTitle: "Soporte IT | Desarrollador Fullstack | Automatizador RPA",
      description: DESCRIPTION,
      sameAs: [
        "https://github.com/vfaundez-dev",
        "https://www.linkedin.com/in/vladimir-faundezh/",
      ],
      image: {
        "@type": "ImageObject",
        url: avatarUrl,
        width: 512,
        height: 512,
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Santiago",
        addressCountry: "CL",
      },
      mainEntityOfPage: { "@id": `${SITE_URL}#webpage` },
    },
  ],
}

// Escapa "<" para que ningún valor pueda cerrar la etiqueta <script>.
const json = JSON.stringify(structuredData).replace(/</g, "\\u003c")

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  )
}
