import './ProjectRow.css'
import type { Project } from '../../contents/projects'
import { useLanguage } from '../../i18n/language'

// Una línea del índice "Más proyectos": toda la fila enlaza al repositorio.
export default function ProjectRow({ project }: { project: Project }) {
    const { l } = useLanguage()
    const href = project.url ?? project.repos?.[0]?.url
    const summary = project.short ? l(project.short) : ''

    return (
        <li>
            <a className='row' href={href} target='_blank' rel='noopener noreferrer'>
                <span className='row__name'>{project.name}</span>
                <span className='row__text'>{summary}</span>
                <span className='row__lang'>{project.language}</span>
            </a>
        </li>
    )
}
