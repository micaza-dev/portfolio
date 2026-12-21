import { useEffect } from 'react'

// La página se pinta con React después de cargar, así que el navegador no
// encuentra el ancla de `/#proyectos` por sí solo: se salta a ella al montar.
export function useHashOnLoad() {
    useEffect(() => {
        const id = decodeURIComponent(location.hash.slice(1))
        if (!id) return
        const target = document.getElementById(id)
        if (!target) return
        const frame = requestAnimationFrame(() => target.scrollIntoView({ behavior: 'instant', block: 'start' }))
        return () => cancelAnimationFrame(frame)
    }, [])
}
