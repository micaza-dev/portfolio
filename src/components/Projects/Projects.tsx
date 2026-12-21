import './Projects.css'
import Section from '../Section/Section'
import ProjectFeature from '../ProjectFeature/ProjectFeature'
import ProjectCard from '../ProjectCard/ProjectCard'
import SearchTree from '../SearchTree/SearchTree'
import { projects, type Project } from '../../contents/projects'
import { featured } from '../../contents/featured'
import { home } from '../../contents/home'
import { useLanguage } from '../../i18n/language'

const featuredProjects = home.featuredProjects
    .map(name => projects.find(p => p.name === name))
    .filter((p): p is Project => p !== undefined && p.name in featured)

const otherProjects = projects.filter(p => !featuredProjects.includes(p))

export default function Projects() {
    const { t } = useLanguage()

    return (
        <Section id='proyectos' title={t.sections.projects} className='projects'>
            <div className='projects__featured'>
                {featuredProjects.map(project => (
                    <ProjectFeature
                        key={project.name}
                        project={project}
                        details={featured[project.name]}
                        media={project.name === 'closed-world' ? <SearchTree /> : undefined}
                    />
                ))}
            </div>

            <h3 className='projects__more-title'>{t.projects.more}</h3>
            <div className='projects__more'>
                {otherProjects.map(project => <ProjectCard key={project.name} project={project} />)}
            </div>
        </Section>
    )
}
