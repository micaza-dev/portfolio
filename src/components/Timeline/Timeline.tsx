import './Timeline.css'
import Section from '../Section/Section'
import { experiences } from '../../contents/experience'
import { projects } from '../../contents/projects'
import { home } from '../../contents/home'
import { useLanguage } from '../../i18n/language'
import { projectId } from '../../lib/projectId'

// Trabajo y estudios juntos, del más reciente al más antiguo.
const entries = [...experiences].sort((a, b) => b.startDate.localeCompare(a.startDate))

// Un proyecto destacado enlaza a su escena en la página; el resto, a su repositorio.
function projectHref(name: string) {
    if (home.featuredProjects.includes(name)) return `#${projectId(name)}`
    const project = projects.find(p => p.name === name)
    return project?.url ?? project?.repos?.[0]?.url
}

export default function Timeline() {
    const { t, l, period } = useLanguage()
    const degree = home.education

    return (
        <Section id='trayectoria' title={t.sections.timeline} className='timeline'>
            <p className='timeline__lead'>
                {l(degree.degree)} {t.timeline.atThe}{' '}
                <a href={degree.institutionUrl} target='_blank' rel='noopener noreferrer'>{l(degree.institution)}</a>
                {degree.summary && <>. {l(degree.summary)}</>}
            </p>

            <ol className='timeline__list'>
                {entries.map(exp => {
                    const current = !exp.endDate
                    const related = exp.projectNames ?? []
                    return (
                        <li key={exp.startDate + exp.title.en} className={`tl${current ? ' is-current' : ''}`}>
                            <span className='tl__date'>{period(exp.startDate, exp.endDate)}</span>
                            <span className='tl__rail' aria-hidden='true'><span className='tl__dot' /></span>
                            <div className='tl__body'>
                                <h3 className='tl__title'>
                                    {l(exp.title)}{' '}
                                    <span className='tl__place'>
                                        {exp.prep ? l(exp.prep) : t.at}{' '}
                                        {exp.companyUrl
                                            ? <a href={exp.companyUrl} target='_blank' rel='noopener noreferrer'>{l(exp.company)}</a>
                                            : l(exp.company)}
                                    </span>
                                </h3>
                                <p className='tl__text'>{l(exp.summary ?? exp.description)}</p>
                                {related.length > 0 && (
                                    <p className='tl__projects'>
                                        {t.timeline.projects}{' '}
                                        {related.map((name, i) => {
                                            const href = projectHref(name)
                                            const external = href !== undefined && !href.startsWith('#')
                                            return (
                                                <span key={name}>
                                                    {i > 0 && ', '}
                                                    {href
                                                        ? <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{name}</a>
                                                        : name}
                                                </span>
                                            )
                                        })}
                                    </p>
                                )}
                            </div>
                        </li>
                    )
                })}
            </ol>
        </Section>
    )
}
