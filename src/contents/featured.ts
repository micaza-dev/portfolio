import type { Localized } from '../i18n/language'

// Lo que se cuenta de cada proyecto destacado (los de `home.featuredProjects`).
// `tagline`: qué es, en una frase. `role`: lo que hice yo, con cifras o decisiones.
export interface FeaturedDetails {
    tagline: Localized
    role: Localized[]
    // Captura principal (nombre sin extensión dentro de su `imageFolder`);
    // por defecto, la primera por orden alfabético.
    image?: string
    // Texto alternativo de la captura principal.
    imageAlt?: Localized
}

export const featured: Record<string, FeaturedDetails> = {
    Astarship: {
        tagline: {
            en: 'Generates balanced tourist itineraries and runs them through a validation workflow with four roles.',
            es: 'Genera itinerarios turísticos equilibrados y los hace pasar por un flujo de validación con cuatro roles.',
        },
        role: [
            {
                en: 'Top contributor in a team of 6: about 360 of more than 860 commits.',
                es: 'Principal contribuidor en un equipo de 6: unos 360 de más de 860 commits.',
            },
            {
                en: 'I set up the backend and its core models with FastAPI, SQLAlchemy 2 and Alembic over PostgreSQL, the bcrypt/JWT authentication and the balanced itinerary generator.',
                es: 'Monté el backend y sus modelos principales con FastAPI, SQLAlchemy 2 y Alembic sobre PostgreSQL, la autenticación con bcrypt/JWT y el generador de itinerarios equilibrados.',
            },
            {
                en: 'I built most of the React 19 frontend: the component library, the pages for each role, the typed API layer with TanStack Query and the accessibility review.',
                es: 'Hice la mayor parte del frontend en React 19: la biblioteca de componentes, las páginas de cada rol, la capa de API tipada con TanStack Query y la revisión de accesibilidad.',
            },
        ],
        imageAlt: {
            en: "Astarship's Today view on a tablet: the day's route with times and a map of Havana",
            es: 'Vista Hoy de Astarship en una tableta: el recorrido del día con horarios y un mapa de La Habana',
        },
    },
    'closed-world': {
        tagline: {
            en: 'A puzzle game where every level is a Prolog program you cannot rewrite, only change how it runs.',
            es: 'Un juego de puzles donde cada nivel es un programa en Prolog que no puedes reescribir, solo cambiar cómo se ejecuta.',
        },
        role: [
            {
                en: 'I wrote a step-by-step Prolog interpreter in Prolog, with backtracking, cut and negation as failure made explicit and checked against SWI-Prolog.',
                es: 'Escribí un intérprete paso a paso de Prolog en Prolog, con el backtracking, el corte y la negación por fallo explícitos y verificado contra SWI-Prolog.',
            },
            {
                en: 'I built the Haskell terminal interface that draws the search tree as a dungeon the adventurer walks through.',
                es: 'Hice la interfaz de terminal en Haskell que dibuja el árbol de búsqueda como una mazmorra que recorre el aventurero.',
            },
            {
                en: 'I designed the levels around one concept each: clause order, cut scope, negation as failure, goal order.',
                es: 'Diseñé cada nivel en torno a un concepto: orden de cláusulas, alcance del corte, negación por fallo, orden de los objetivos.',
            },
        ],
    },
    'BrushBot-3000': {
        tagline: {
            en: 'A pixel-art editor driven by BrushScript, a small language of my own, with a bot that paints live on a canvas.',
            es: 'Un editor de pixel art controlado por BrushScript, un lenguaje propio, con un bot que pinta en vivo sobre un lienzo.',
        },
        role: [
            {
                en: 'I built the whole interpreter pipeline in C#: lexer, parser, semantic analyzer and tree-walking interpreter.',
                es: 'Construí todo el pipeline del intérprete en C#: lexer, parser, analizador semántico e intérprete tree-walking.',
            },
            {
                en: 'I made the Godot editor with step-by-step execution, adjustable speed, file loading and the language reference built in.',
                es: 'Hice el editor en Godot con ejecución paso a paso, velocidad ajustable, carga de archivos y la referencia del lenguaje integrada.',
            },
            {
                en: 'I wrote a Python tool that turns any image into a BrushScript program.',
                es: 'Escribí una herramienta en Python que convierte cualquier imagen en un programa de BrushScript.',
            },
        ],
        imageAlt: {
            en: 'BrushBot-3000 editor: a BrushScript program on the left, the pixel drawing in the middle and the language reference on the right',
            es: 'Editor de BrushBot-3000: un programa en BrushScript a la izquierda, el dibujo en píxeles en el centro y la referencia del lenguaje a la derecha',
        },
    },
    Shelfie: {
        tagline: {
            en: 'A personal library manager that finds books in Open Library and keeps your own shelves.',
            es: 'Un gestor de biblioteca personal que busca libros en Open Library y guarda tus propias estanterías.',
        },
        role: [
            {
                en: 'I built the backend with FastAPI and Beanie: it searches the Open Library API and normalizes each book into MongoDB.',
                es: 'Hice el backend con FastAPI y Beanie: busca en la API de Open Library y normaliza cada libro en MongoDB.',
            },
            {
                en: 'I built the React 19 + TypeScript frontend as a separate repository that talks to the API.',
                es: 'Hice el frontend en React 19 + TypeScript como un repositorio aparte que consume la API.',
            },
        ],
        imageAlt: {
            en: "Shelfie's library view with book covers",
            es: 'Vista de biblioteca de Shelfie con las portadas de los libros',
        },
    },
    'Mistborn Maze': {
        tagline: {
            en: 'A real-time maze game for two players, made with Godot 4 and C#.',
            es: 'Un juego de laberinto en tiempo real para dos jugadores, hecho con Godot 4 y C#.',
        },
        role: [
            {
                en: 'I generate every maze procedurally with a depth-first search.',
                es: 'Genero cada laberinto de forma procedural con una búsqueda en profundidad.',
            },
            {
                en: 'I designed 6 characters with their own abilities and enemies that react to what their sensors detect.',
                es: 'Diseñé 6 personajes con habilidades propias y enemigos que reaccionan a lo que detectan sus sensores.',
            },
            {
                en: 'I closed the game loop with traps, scoring and a split screen for both players.',
                es: 'Cerré el ciclo de juego con trampas, puntuación y pantalla partida para los dos jugadores.',
            },
        ],
        image: '405483521-d8cf9a7a-0662-45b6-8f63-c2c3d40b8d87',
        imageAlt: {
            en: 'Mistborn Maze character select: each player picks a character and sees its health, speed and ability',
            es: 'Selección de personajes de Mistborn Maze: cada jugador elige personaje y ve su salud, velocidad y habilidad',
        },
    },
}
