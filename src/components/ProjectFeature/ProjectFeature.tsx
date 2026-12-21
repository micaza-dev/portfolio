import type { ReactNode } from 'react'
import './ProjectFeature.css'
import type { Project } from '../../contents/projects'
import type { FeaturedDetails } from '../../contents/featured'
import { getProjectImage } from '../../contents/projectImages'
import { useLanguage } from '../../i18n/language'
import { projectId } from '../../lib/projectId'

interface ProjectFeatureProps {
    project: Project
    details: FeaturedDetails
    // Sustituye a la captura (p. ej. la figura de closed-world).
    media?: ReactNode
}

export default function ProjectFeature({ project, details, media }: ProjectFeatureProps) {
    const { t, l, tag } = useLanguage()
    const image = project.imageFolder ? getProjectImage(project.imageFolder, details.image) : undefined
    const stack = [...new Set([project.language, ...project.tags])].map(tag)
    const links = project.repos
        ? project.repos.map(r => ({ href: r.url, label: t.projects.codeOf(r.label) }))
        : project.url ? [{ href: project.url, label: t.projects.viewCode }] : []
    const titleId = `${projectId(project.name)}-titulo`

    return (
        <article id={projectId(project.name)} className='feature' aria-labelledby={titleId}>
            {media ?? (image && (
                <img
                    className='feature__image'
                    src={image.src}
                    srcSet={image.srcSet}
                    sizes='(max-width: 760px) calc(100vw - 32px), (max-width: 1296px) calc(100vw - 96px), 1200px'
                    width={1600}
                    height={900}
                    alt={details.imageAlt ? l(details.imageAlt) : ''}
                    loading='lazy'
                    decoding='async'
                />
            ))}

            <div className='feature__body'>
                <div className='feature__intro'>
                    <h3 id={titleId} className='feature__name'>{project.name}</h3>
                    <p className='feature__tagline'>{l(details.tagline)}</p>
                </div>

                <div className='feature__aside'>
                    <ul className='feature__role'>
                        {details.role.map(r => <li key={r.en}>{l(r)}</li>)}
                    </ul>
                    <p className='feature__stack'>{stack.join(', ')}</p>
                    {links.length > 0 && (
                        <div className='feature__links'>
                            {links.map(link => (
                                <a key={link.href} href={link.href} target='_blank' rel='noopener noreferrer'>
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </article>
    )
}
