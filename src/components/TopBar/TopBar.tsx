import './TopBar.css'
import { useLanguage } from '../../i18n/language'
import { useActiveSection } from '../../hooks/useActiveSection'

interface TopBarProps {
    theme: 'light' | 'dark'
    toggleTheme: () => void
}

const SECTION_IDS = ['sobre-mi', 'proyectos', 'trayectoria', 'contacto'] as const

function SunIcon() {
    return (
        <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' aria-hidden='true'>
            <circle cx='12' cy='12' r='4' />
            <path d='M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4' />
        </svg>
    )
}

function MoonIcon() {
    return (
        <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinejoin='round' aria-hidden='true'>
            <path d='M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z' />
        </svg>
    )
}

export default function TopBar({ theme, toggleTheme }: TopBarProps) {
    const { t, lang, setLang } = useLanguage()
    const active = useActiveSection([...SECTION_IDS])
    const other = lang === 'es' ? 'en' : 'es'

    const labels: Record<typeof SECTION_IDS[number], string> = {
        'sobre-mi': t.sections.about,
        proyectos: t.sections.projects,
        trayectoria: t.sections.timeline,
        contacto: t.sections.contact,
    }

    return (
        <header className='topbar'>
            <div className='topbar__inner'>
                <a href='#inicio' className='topbar__name'>Miguel Cazorla</a>

                <nav className='topbar__nav' aria-label={t.sectionsNav}>
                    {SECTION_IDS.map(id => (
                        <a
                            key={id}
                            href={`#${id}`}
                            className='topbar__link'
                            aria-current={active === id ? 'location' : undefined}
                        >
                            {labels[id]}
                        </a>
                    ))}
                </nav>

                <div className='topbar__tools'>
                    <button
                        type='button'
                        className='topbar__toggle'
                        onClick={() => setLang(other)}
                        aria-label={t.switchLanguage}
                        lang={other}
                    >
                        {other.toUpperCase()}
                    </button>
                    <button
                        type='button'
                        className='topbar__toggle'
                        onClick={toggleTheme}
                        aria-label={t.switchTheme[theme]}
                        title={t.switchTheme[theme]}
                    >
                        {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
                    </button>
                </div>
            </div>
        </header>
    )
}
