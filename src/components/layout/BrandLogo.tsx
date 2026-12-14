import styles from "./brand-logo.module.css"

/**
 * Definitive VFH logo (PNG rasters in `public/brand/`).
 *
 * Each size ships 1x / 2x / 3x files that are exact integer multiples of the
 * 1x file, so the browser maps image pixels 1:1 at DPR 1, 2 and 3. Both theme
 * variants are rendered and CSS shows the one that matches the active theme
 * (`.light` on <html>), without JavaScript.
 */
const SIZES = {
  navbar: { width: 105, height: 34, heights: [34, 68, 102] },
  footer: { width: 87, height: 28, heights: [28, 56, 84] },
} as const

const THEMES = ["dark", "light"] as const

type BrandLogoProps = {
  size: keyof typeof SIZES
}

const logoSrc = (theme: (typeof THEMES)[number], height: number) =>
  `/brand/vfh-logo-${theme}-h${height}.png`

export function BrandLogo({ size }: BrandLogoProps) {
  const { width, height, heights } = SIZES[size]

  return (
    <>
      {THEMES.map((theme) => (
        <img
          key={theme}
          className={[
            styles.logo,
            styles[size],
            theme === "dark" ? styles.themeDark : styles.themeLight,
          ].join(" ")}
          src={logoSrc(theme, heights[0])}
          srcSet={heights
            .map((h, index) => `${logoSrc(theme, h)} ${index + 1}x`)
            .join(", ")}
          width={width}
          height={height}
          alt=""
          draggable={false}
          decoding="async"
        />
      ))}
    </>
  )
}
