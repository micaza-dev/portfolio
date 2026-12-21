import './DefaultPage.css'
import Section from '../components/Section/Section'
import LanguageSelect from '../components/LanguageSelect/LanguageSelect'
import Home from '../components/Sections/Home/Home'
import Projects from '../components/Sections/Projects/Projects'
import TimeLine from '../components/Sections/TimeLine/TimeLine'
import { contact } from '../contents/contact'
import { useLanguage } from '../i18n/language'
import { useHashOnLoad } from '../hooks/useHashOnLoad'

interface DefaultPageProps {
    theme: 'light' | 'dark'
    toggleTheme: () => void
}

// Una sola página: cada sección tiene su ancla y se llega a ella con scroll.
export default function DefaultPage({ theme, toggleTheme }: DefaultPageProps) {
    const { t, l, lang } = useLanguage()
    useHashOnLoad()

    return (
        <>
            <a className='skip-link' href='#contenido'>{t.skipToContent}</a>
            <header className='page-header'>
                <a href='#inicio' className='page-header__name'>Miguel Cazorla</a>
                <LanguageSelect />
                <button type='button' onClick={toggleTheme} aria-label={t.switchTheme[theme]}>
                    {theme === 'light' ? '☾' : '☀'}
                </button>
            </header>

            <main id='contenido'>
                <Section id='inicio'>
                    <h1>Miguel Cazorla Zamora</h1>
                    <p>{t.role}</p>
                </Section>

                <Section id='sobre-mi' title={t.sections.about}>
                    <Home />
                </Section>

                <Section id='proyectos' title={t.sections.projects}>
                    <Projects />
                </Section>

                <Section id='trayectoria' title={t.sections.timeline}>
                    <TimeLine />
                </Section>

                <Section id='contacto' title={t.sections.contact}>
                    <ul>
                        <li>{contact.email}</li>
                        <li>{contact.phone}</li>
                        <li>{l(contact.location)}</li>
                        {contact.socials.map(s => (
                            <li key={s.name}><a href={s.url} target='_blank' rel='noopener noreferrer'>{s.name}</a></li>
                        ))}
                        <li><a href={l(contact.cvUrl)} download={`Miguel-Cazorla-Zamora-CV-${lang}.pdf`}>{t.downloadCv}</a></li>
                    </ul>
                </Section>
            </main>
        </>
    )
}
