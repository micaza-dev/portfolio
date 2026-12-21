import './Hero.css'
import BrushScript from '../BrushScript/BrushScript'
import Button from '../Button/Button'
import { NAME_COLS, NAME_PROGRAM, NAME_ROWS } from '../../lib/brushscript'
import { contact } from '../../contents/contact'
import { useLanguage } from '../../i18n/language'

export default function Hero() {
    const { t, l, lang } = useLanguage()

    return (
        <section id='inicio' className='hero' aria-labelledby='hero-nombre'>
            <div className='hero__inner'>
                <figure className='hero__figure'>
                    <BrushScript source={NAME_PROGRAM} cols={NAME_COLS} rows={NAME_ROWS} labels={t.hero} />
                    <figcaption className='hero__caption'>
                        {t.hero.captionBefore}
                        <a href='#brushbot-3000'>BrushBot-3000</a>
                        {t.hero.captionAfter}
                    </figcaption>
                </figure>

                <div className='hero__text'>
                    <h1 id='hero-nombre' className='hero__name'>Miguel Cazorla Zamora</h1>
                    <p className='hero__tagline'>{t.hero.tagline}</p>
                    <p className='hero__intro'>{t.hero.intro}</p>
                    <div className='hero__actions'>
                        <Button href='#proyectos'>{t.hero.viewProjects}</Button>
                        <Button variant='quiet' href={l(contact.cvUrl)} download={`Miguel-Cazorla-Zamora-CV-${lang}.pdf`}>
                            {t.downloadCv}
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    )
}
