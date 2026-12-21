import type { ReactNode } from 'react'
import './Section.css'

interface SectionProps {
    id: string
    title?: string
    // Título solo para lectores de pantalla (p. ej. el hero, cuyo h1 ya es visible).
    hiddenTitle?: boolean
    className?: string
    children: ReactNode
}

// Bloque de página con ancla compartible (`/#proyectos`) y el ancho de `--pagina`.
export default function Section({ id, title, hiddenTitle = false, className = '', children }: SectionProps) {
    const titleId = title ? `${id}-titulo` : undefined
    return (
        <section id={id} className={`section ${className}`.trim()} aria-labelledby={titleId}>
            <div className='section__inner'>
                {title && (
                    <h2 id={titleId} className={hiddenTitle ? 'visually-hidden' : 'section__title'}>
                        {title}
                    </h2>
                )}
                {children}
            </div>
        </section>
    )
}
