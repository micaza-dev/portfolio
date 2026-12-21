// Capturas de proyectos ya optimizadas por scripts/optimize-images.sh:
// public/images/projects/<Carpeta>/<nombre>-{800,1600}.webp
// Los originales están en design/screenshots/projects y no se publican.

const files = Object.keys(import.meta.glob('/public/images/projects/**/*.webp'))

export interface ProjectImage {
    src: string
    srcSet: string
}

const url = (path: string) => `${import.meta.env.BASE_URL}${path.slice('/public/'.length)}`

// Nombres de las capturas de una carpeta, sin el sufijo de ancho, en orden alfabético.
function imageNames(folder: string): string[] {
    const prefix = `/public/images/projects/${folder}/`
    const names = files
        .filter(path => path.startsWith(prefix))
        .map(path => path.slice(prefix.length).replace(/-(800|1600)\.webp$/, ''))
    return [...new Set(names)].sort()
}

// La captura `name` (sin extensión) de la carpeta, o la primera por orden alfabético.
export function getProjectImage(folder: string, name?: string): ProjectImage | undefined {
    const chosen = name ?? imageNames(folder)[0]
    if (!chosen) return undefined
    const base = `/public/images/projects/${folder}/${chosen}`
    if (!files.includes(`${base}-1600.webp`)) return undefined
    return {
        src: url(`${base}-1600.webp`),
        srcSet: `${url(`${base}-800.webp`)} 800w, ${url(`${base}-1600.webp`)} 1600w`,
    }
}
