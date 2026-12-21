import { useState, useEffect } from 'react'
import DefaultPage from './pages/DefaultPage'
import LanguageProvider from './i18n/LanguageProvider'

type Theme = 'light' | 'dark'

const THEME_KEY = 'theme'

// El script inline de index.html ya fijó data-theme (guardado o del sistema).
function initialTheme(): Theme {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'
}

function savedTheme(): string | null {
    try {
        return localStorage.getItem(THEME_KEY)
    } catch {
        return null
    }
}

export default function App() {
    const [theme, setTheme] = useState<Theme>(initialTheme)

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
    }, [theme])

    // Mientras no haya una elección guardada, el tema sigue al del sistema.
    useEffect(() => {
        const query = matchMedia('(prefers-color-scheme: dark)')
        function onChange(e: MediaQueryListEvent) {
            if (!savedTheme()) setTheme(e.matches ? 'dark' : 'light')
        }
        query.addEventListener('change', onChange)
        return () => query.removeEventListener('change', onChange)
    }, [])

    const toggleTheme = () => {
        setTheme(t => {
            const next = t === 'light' ? 'dark' : 'light'
            try {
                localStorage.setItem(THEME_KEY, next)
            } catch {
                // Sin almacenamiento (modo privado): el cambio vale para esta visita.
            }
            return next
        })
    }

    return (
        <LanguageProvider>
            <DefaultPage theme={theme} toggleTheme={toggleTheme} />
        </LanguageProvider>
    )
}
