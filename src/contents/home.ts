import type { Localized } from '../i18n/language'

export interface SkillGroup {
    label: Localized
    items: string[]
}

export interface Education {
    degree: Localized
    institution: Localized
    institutionUrl?: string
    // 'YYYY-MM'. Sin endDate, sigue en curso.
    startDate: string
    endDate?: string
    summary?: Localized
}

export const home = {
    about: {
        // Abre la sección en grande: es la única broma de la página.
        statement: {
            en: 'I once told a joke to an interpreter and it threw a SyntaxError, so I created my own.',
            es: 'Una vez le conté un chiste a un intérprete y me lanzó un SyntaxError, así que creé el mío.',
        } as Localized,
        body: {
            en: "I build web applications, from React interfaces to APIs in Python with FastAPI and in C# with .NET. I also work with Godot Engine, not only for games but as the graphical layer of my own interpreter. Away from the keyboard, you'll usually find me deep in a fantasy novel.",
            es: 'Desarrollo aplicaciones web, desde interfaces en React hasta APIs en Python con FastAPI y en C# con .NET. También trabajo con Godot Engine, no solo para videojuegos sino como capa gráfica de mi propio intérprete. Lejos del teclado, lo normal es encontrarme metido en una novela de fantasía.',
        } as Localized,
    },
    techSkills: [
        { label: { en: 'Languages', es: 'Lenguajes' }, items: ['TypeScript', 'Python', 'C#', 'C++'] },
        { label: { en: 'Frontend', es: 'Frontend' }, items: ['React', 'CSS', 'Vite'] },
        { label: { en: 'Backend and databases', es: 'Backend y bases de datos' }, items: ['FastAPI', '.NET', 'PostgreSQL', 'MongoDB'] },
        { label: { en: 'Tools', es: 'Herramientas' }, items: ['Docker', 'Linux', 'Vitest', 'Godot'] },
    ] as SkillGroup[],
    // Nombres de `projects.ts` que se presentan en grande, en este orden.
    featuredProjects: ['Astarship', 'closed-world', 'BrushBot-3000', 'Shelfie', 'Mistborn Maze'],
    education: {
        degree: { en: 'BSc in Computer Science', es: 'Licenciatura en Ciencia de la Computación' },
        institution: { en: 'University of Havana', es: 'Universidad de La Habana' },
        institutionUrl: 'https://uh.cu',
        startDate: '2024-09',
        summary: {
            en: 'Currently in 3rd year, with the 5th semester completed. Coursework in algorithms, data structures, databases, software engineering, computer networks, operating systems, declarative programming and optimization.',
            es: 'Actualmente en 3er año, con el 5to semestre aprobado. Asignaturas de algoritmos, estructuras de datos, bases de datos, ingeniería de software, redes de computadoras, sistemas operativos, programación declarativa y optimización.',
        },
    } as Education,
    learning: [
        { en: 'testing and CI/CD pipelines', es: 'testing y pipelines de CI/CD' },
        { en: 'backend architecture and API design', es: 'arquitectura backend y diseño de APIs' },
        { en: 'containerized deployments with Docker', es: 'despliegues en contenedores con Docker' },
    ] as Localized[],
}
