import { useSyncExternalStore } from 'react'

// Cambia cada vez que cambia el tema, para repintar lo que lee colores de los
// tokens en JS (p. ej. un canvas).
let version = 0

function subscribe(onChange: () => void) {
    const observer = new MutationObserver(() => {
        version++
        onChange()
    })
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => observer.disconnect()
}

export function useThemeVersion(): number {
    return useSyncExternalStore(subscribe, () => version, () => 0)
}
