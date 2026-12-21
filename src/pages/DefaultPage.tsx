import TopBar from '../components/TopBar/TopBar'
import Hero from '../components/Hero/Hero'
import About from '../components/About/About'
import Projects from '../components/Projects/Projects'
import Timeline from '../components/Timeline/Timeline'
import Contact from '../components/Contact/Contact'
import Footer from '../components/Footer/Footer'
import { useLanguage } from '../i18n/language'
import { useHashOnLoad } from '../hooks/useHashOnLoad'

interface DefaultPageProps {
    theme: 'light' | 'dark'
    toggleTheme: () => void
}

// Una sola página: cada sección tiene su ancla y se llega a ella con scroll.
export default function DefaultPage({ theme, toggleTheme }: DefaultPageProps) {
    const { t } = useLanguage()
    useHashOnLoad()

    return (
        <>
            <a className='skip-link' href='#contenido'>{t.skipToContent}</a>
            <TopBar theme={theme} toggleTheme={toggleTheme} />

            <main id='contenido'>
                <Hero />
                <About />
                <Projects />
                <Timeline />
                <Contact />
            </main>

            <Footer />
        </>
    )
}
