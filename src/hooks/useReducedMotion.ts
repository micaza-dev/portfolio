import { useSyncExternalStore } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

function subscribe(onChange: () => void) {
    const query = matchMedia(QUERY)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
}

export function useReducedMotion(): boolean {
    return useSyncExternalStore(subscribe, () => matchMedia(QUERY).matches, () => false)
}
