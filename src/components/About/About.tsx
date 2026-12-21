import './About.css'
import Section from '../Section/Section'
import { home } from '../../contents/home'
import { useLanguage } from '../../i18n/language'

export default function About() {
    const { t, l, lang } = useLanguage()
    const learning = new Intl.ListFormat(lang, { type: 'conjunction' }).format(home.learning.map(l))

    return (
        <Section id='sobre-mi' title={t.sections.about} className='about'>
            <div className='about__layout'>
                <img
                    className='about__photo'
                    src={`${import.meta.env.BASE_URL}images/miguel-160.webp`}
                    srcSet={`${import.meta.env.BASE_URL}images/miguel-160.webp 1x, ${import.meta.env.BASE_URL}images/miguel-320.webp 2x`}
                    alt={t.about.photoAlt}
                    width={160}
                    height={160}
                    loading='lazy'
                />

                <div className='about__text'>
                    <p className='about__statement'>{l(home.about.statement)}</p>
                    <p className='about__body'>{l(home.about.body)}</p>

                    <dl className='about__skills'>
                        {home.techSkills.map(group => (
                            <div key={group.label.en} className='about__skill-row'>
                                <dt>{l(group.label)}</dt>
                                <dd>{group.items.join(', ')}</dd>
                            </div>
                        ))}
                    </dl>

                    <p className='about__learning'>
                        {t.about.learning} {learning}.
                    </p>
                </div>
            </div>
        </Section>
    )
}
