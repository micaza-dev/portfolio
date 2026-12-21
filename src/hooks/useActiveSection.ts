import { useEffect, useState } from 'react'

// Devuelve el id de la sección que cruza la franja del 35–45 % del alto de la
// ventana: es la que se está leyendo. Fuera de todas, cadena vacía.
export function useActiveSection(ids: string[]): string {
    const [active, setActive] = useState('')
    const key = ids.join('|')

    useEffect(() => {
        const sections = key.split('|')
            .map(id => document.getElementById(id))
            .filter((el): el is HTMLElement => el !== null)
        if (sections.length === 0) return

        const visible = new Set<string>()
        const observer = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (entry.isIntersecting) visible.add(entry.target.id)
                else visible.delete(entry.target.id)
            }
            // Si dos secciones tocan la franja, gana la que va primero en la página.
            setActive(sections.find(s => visible.has(s.id))?.id ?? '')
        }, { rootMargin: '-35% 0px -55% 0px' })

        sections.forEach(s => observer.observe(s))
        return () => observer.disconnect()
    }, [key])

    return active
}
