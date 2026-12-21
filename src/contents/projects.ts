import type { Localized } from '../i18n/language'

export interface Repo {
    label: string
    url: string
}

export interface Project {
    name: string
    description: Localized
    url?: string
    repos?: Repo[]
    language: string
    stars: number
    forks: number
    tags: string[]
    imageFolder?: string
    // Una línea (≤ 70 caracteres) para el índice de "Más proyectos".
    short?: Localized
}

export const projects: Project[] = [
    {
        name: 'Astarship',
        description: {
            en: 'Full-stack platform that automatically generates balanced tourist itineraries (activity-type proportions, category coverage and physical effort) with a four-role validation workflow: admin, guide, operations manager and tourist. Built by a team of 6 for Databases II and Software Engineering, where I was the top contributor (~360 of 860+ commits) across the whole stack: the backend scaffolding and core FastAPI + SQLAlchemy 2 + Alembic models over PostgreSQL, bcrypt/JWT authentication with ownership rules, the balanced itinerary generator, the ER model, and most of the React 19 + TypeScript frontend (component library, role-based pages, typed TanStack Query API layer and accessibility review), plus reports and CI.',
            es: 'Plataforma full-stack que genera automáticamente itinerarios turísticos equilibrados (proporción por tipo de actividad, cobertura de categorías y esfuerzo físico) con un flujo de validación de cuatro roles: administrador, guía, jefe de operaciones y turista. Hecha por un equipo de 6 para Bases de Datos II e Ingeniería de Software, donde fui el principal contribuidor (~360 de más de 860 commits) en todo el stack: la base del backend y los modelos principales con FastAPI + SQLAlchemy 2 + Alembic sobre PostgreSQL, la autenticación con bcrypt/JWT y reglas de propiedad, el generador de itinerarios equilibrados, el modelo entidad-relación y la mayor parte del frontend en React 19 + TypeScript (biblioteca de componentes, páginas por rol, capa de API tipada con TanStack Query y revisión de accesibilidad), además de reportes y CI.',
        },
        url: 'https://github.com/alfonsotejeda/astarship',
        language: 'Python',
        stars: 5,
        forks: 0,
        tags: ['FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Docker', 'CI/CD'],
        imageFolder: 'Astarship'
    },
    {
        name: 'closed-world',
        short: { en: 'Puzzle game built on a step-by-step Prolog interpreter.', es: 'Juego de puzles sobre un intérprete paso a paso de Prolog.' },
        description: {
            en: 'Puzzle game where every level is a Prolog program whose search order keeps the adventurer from the treasure: you cannot rewrite it, only change how it runs. Powered by a step-by-step Prolog interpreter written in Prolog, with explicit backtracking, cut and negation as failure, verified against SWI-Prolog, and a Haskell terminal UI that draws the search tree as a dungeon.',
            es: 'Juego de puzles donde cada nivel es un programa en Prolog cuyo orden de búsqueda impide al aventurero llegar al tesoro: no puedes reescribirlo, solo cambiar cómo se ejecuta. Lo mueve un intérprete paso a paso de Prolog escrito en Prolog, con backtracking, corte y negación por fallo explícitos, verificado contra SWI-Prolog, y una interfaz de terminal en Haskell que dibuja el árbol de búsqueda como una mazmorra.',
        },
        url: 'https://github.com/micaza-dev/closed-world',
        language: 'Prolog',
        stars: 0,
        forks: 0,
        tags: ['Haskell', 'Interpreter', 'Logic Programming', 'Game Dev'],
    },
    {
        name: 'portfolio',
        short: { en: 'This site: React 19, TypeScript and Vite, in two languages.', es: 'Esta web: React 19, TypeScript y Vite, en dos idiomas.' },
        description: {
            en: 'Personal developer portfolio built with React 19, TypeScript and Vite, with a component-based architecture, typed content files, light/dark theming and English/Spanish support.',
            es: 'Portafolio personal construido con React 19, TypeScript y Vite, con una arquitectura basada en componentes, archivos de contenido tipados, tema claro/oscuro y soporte en inglés y español.',
        },
        url: 'https://github.com/micaza-dev/portfolio',
        language: 'TypeScript',
        stars: 0,
        forks: 0,
        tags: ['React', 'CSS', 'Vite'],
    },
    {
        name: 'damero',
        short: { en: 'Styled QR codes with your logo, fully in the browser.', es: 'Códigos QR con estilo y tu logo, todo en el navegador.' },
        description: {
            en: 'Client-side QR code generator built with React 19, TypeScript and Vite: renders styled QR codes through qr-code-styling, composes raster or SVG logos over the PNG and SVG exports, and keeps a FIFO localStorage history. Fully static, with no backend and no network calls, so the user\'s logo never leaves the browser.',
            es: 'Generador de códigos QR en el cliente construido con React 19, TypeScript y Vite: genera códigos QR con estilo mediante qr-code-styling, compone logos raster o SVG sobre las exportaciones PNG y SVG, y guarda un historial FIFO en localStorage. Totalmente estático, sin backend ni llamadas de red, así que el logo del usuario nunca sale del navegador.',
        },
        url: 'https://github.com/micaza-dev/damero',
        language: 'TypeScript',
        stars: 0,
        forks: 0,
        tags: ['React', 'Vite', 'CSS', 'Vitest'],
        imageFolder: 'Damero'
    },
    {
        name: 'ToDo',
        short: { en: 'To-do app with a .NET 10 API, PostgreSQL and React.', es: 'Lista de tareas con API en .NET 10, PostgreSQL y React.' },
        description: {
            en: 'Full-stack to-do application with a .NET 10 minimal-API backend that queries PostgreSQL directly through Npgsql, a React 19 + TypeScript frontend consuming it via a typed API client, and a Dockerized database, covering full CRUD over the task list.',
            es: 'Aplicación de tareas full-stack con un backend de API mínima en .NET 10 que consulta PostgreSQL directamente mediante Npgsql, un frontend en React 19 + TypeScript que la consume a través de un cliente de API tipado y una base de datos en Docker, con CRUD completo sobre la lista de tareas.',
        },
        url: 'https://github.com/micaza-dev/ToDo',
        language: 'C#',
        stars: 0,
        forks: 0,
        tags: ['.NET', 'PostgreSQL', 'TypeScript', 'CSS','Docker'],
    },
    {
        name: 'Shelfie',
        description: {
            en: 'Full-stack personal library manager built end to end to practice FastAPI and Beanie: a Python backend that searches and normalizes books from the Open Library API into MongoDB, paired with a React 19 + TypeScript frontend, shipped as two independent repositories.',
            es: 'Gestor de biblioteca personal full-stack construido de principio a fin para practicar FastAPI y Beanie: un backend en Python que busca y normaliza libros de la API de Open Library en MongoDB, junto a un frontend en React 19 + TypeScript, publicado como dos repositorios independientes.',
        },
        repos: [
            { label: 'Backend', url: 'https://github.com/micaza-dev/shelfie-backend' },
            { label: 'Frontend', url: 'https://github.com/micaza-dev/shelfie-frontend' },
        ],
        language: 'Python',
        stars: 0,
        forks: 0,
        tags: ['FastAPI', 'MongoDB', 'TypeScript','React', 'CSS','Docker'],
        imageFolder: 'Shelfie'
    },
    {
        name: 'Mistborn Maze',
        description: {
            en: 'Real-time 2-player competitive maze game in Godot 4 and C# with procedural generation via DFS, 6 characters with unique abilities, sensor-based enemy AI, and a complete game loop including traps, scoring, and an original soundtrack.',
            es: 'Juego de laberinto competitivo para 2 jugadores en tiempo real, hecho en Godot 4 y C#, con generación procedural mediante DFS, 6 personajes con habilidades únicas, IA enemiga basada en sensores y un ciclo de juego completo con trampas, puntuación y banda sonora original.',
        },
        url: 'https://github.com/micaza-dev/Mistborn-Maze',
        language: 'C#',
        stars: 3,
        forks: 0,
        tags: ['Godot', 'Procedural Generation', 'Multiplayer', 'Game Dev'],
        imageFolder: 'Mistborn Maze'
    },
    {
        name: 'BrushBot-3000',
        description: {
            en: 'Educational pixel-art tool built in Godot and C# that implements a full interpreter pipeline (lexer, parser, semantic analyzer and tree-walking interpreter) for a custom language that controls a bot drawing live on a canvas.',
            es: 'Herramienta educativa de pixel art construida en Godot y C# que implementa un pipeline de intérprete completo (lexer, parser, analizador semántico e intérprete tree-walking) para un lenguaje de dominio específico que controla un bot que dibuja en vivo sobre un lienzo.',
        },
        url: 'https://github.com/micaza-dev/BrushBot-3000',
        language: 'C#',
        stars: 4,
        forks: 0,
        tags: ['Godot', 'Interpreter', 'Compiler Design', 'Custom Language'],
        imageFolder: 'BrushBot-3000'
    },
    {
        name: 'Proyecto-SMIPS-2025-2026',
        short: { en: 'Simplified MIPS processor in Logisim with a Python test harness.', es: 'Procesador MIPS simplificado en Logisim con pruebas en Python.' },
        description: {
            en: 'Simplified MIPS processor (S-MIPS) implemented in Logisim, validated by a Python-based test harness with an assembler, test runner and cost evaluator that checks correctness.',
            es: 'Procesador MIPS simplificado (S-MIPS) implementado en Logisim y validado con un arnés de pruebas en Python que incluye ensamblador, ejecutor de pruebas y evaluador de coste para comprobar su corrección.',
        },
        url: 'https://github.com/micaza-dev/Proyecto-SMIPS-2025-2026',
        language: 'Python',
        stars: 1,
        forks: 0,
        tags: ['Computer Architecture', 'MIPS', 'Logisim', 'Digital Circuits'],
        imageFolder: 'SMIPS'
    },
    {
        name: 'data-structures-and-algorithms',
        short: { en: 'C++ competitive programming library: trees, DSU and graphs.', es: 'Biblioteca de programación competitiva en C++: árboles, DSU, grafos.' },
        description: {
            en: 'Competitive-programming C++ library implementing advanced structures (segment trees, binary trie, DSU) and graph algorithms including Dijkstra, Floyd-Warshall, Ford-Fulkerson, Tarjan, KMP and more.',
            es: 'Biblioteca de programación competitiva en C++ que implementa estructuras avanzadas (segment trees, binary trie, DSU) y algoritmos de grafos como Dijkstra, Floyd-Warshall, Ford-Fulkerson, Tarjan, KMP y más.',
        },
        url: 'https://github.com/micaza-dev/data-structures-and-algorithms',
        language: 'C++',
        stars: 1,
        forks: 0,
        tags: ['Algorithms', 'Data Structures', 'Competitive Programming'],
    },
    {
        name: 'dsa-with-rust',
        short: { en: 'Data structures and graph algorithms in Rust, with doc-tests.', es: 'Estructuras de datos y algoritmos de grafos en Rust, con doc-tests.' },
        description: {
            en: 'Rust library crate implementing DSU, Trie, Segment Tree and graph structures (adjacency list and matrix) with algorithms including BFS, DFS and KMP, O(log n) range queries, and full rustdoc documentation with comprehensive doc-tests.',
            es: 'Crate de biblioteca en Rust que implementa DSU, Trie, Segment Tree y estructuras de grafos (lista y matriz de adyacencia) con algoritmos como BFS, DFS y KMP, consultas de rango en O(log n) y documentación completa con rustdoc y doc-tests exhaustivos.',
        },
        url: 'https://github.com/micaza-dev/dsa-with-rust',
        language: 'Rust',
        stars: 0,
        forks: 0,
        tags: ['Data Structures', 'Algorithms'],
    },
    {
        name: 'web-server',
        short: { en: 'Multithreaded HTTP/1.1 server using only the standard library.', es: 'Servidor HTTP/1.1 multihilo solo con la biblioteca estándar.' },
        description: {
            en: 'Multithreaded HTTP/1.1 web server built from scratch in Rust using only the standard library (TcpListener, TcpStream and a custom thread pool) capable of serving static files and handling concurrent connections.',
            es: 'Servidor web HTTP/1.1 multihilo construido desde cero en Rust usando solo la biblioteca estándar (TcpListener, TcpStream y un pool de hilos propio), capaz de servir archivos estáticos y atender conexiones concurrentes.',
        },
        url: 'https://github.com/micaza-dev/web-server',
        language: 'Rust',
        stars: 0,
        forks: 0,
        tags: ['HTTP', 'TCP', 'Multithreading', 'Systems Programming'],
    },
    {
        name: 'QR-Generator',
        short: { en: 'Command-line QR generator that embeds a centered logo.', es: 'Generador de QR por línea de comandos con un logo en el centro.' },
        description: {
            en: 'Python CLI tool that generates customized QR codes using qrcode and Pillow, embedding a centered logo via LANCZOS resampling and ERROR_CORRECT_H error correction to preserve scannability despite the image overlay.',
            es: 'Herramienta CLI en Python que genera códigos QR personalizados con qrcode y Pillow, incrustando un logo centrado mediante remuestreo LANCZOS y corrección de errores ERROR_CORRECT_H para mantener la legibilidad pese a la imagen superpuesta.',
        },
        url: 'https://github.com/micaza-dev/qrgen',
        language: 'Python',
        stars: 1,
        forks: 0,
        tags: ['QR Code', 'Pillow', 'Image Processing', 'CLI'],
    },
    {
        name: 'Riemann-Integrable',
        short: { en: 'LaTeX proof of Riemann, Darboux and Cauchy integrability.', es: 'Prueba en LaTeX de la integrabilidad de Riemann, Darboux y Cauchy.' },
        description: {
            en: 'Academic LaTeX paper proving the equivalence of Riemann, Darboux and Cauchy integrability with formal epsilon-delta proofs, accompanied by a Python visualization (NumPy, Matplotlib, SymPy) that animates Darboux sums in real time with configurable functions and partition counts.',
            es: 'Artículo académico en LaTeX que demuestra la equivalencia de la integrabilidad de Riemann, Darboux y Cauchy con demostraciones formales épsilon-delta, acompañado de una visualización en Python (NumPy, Matplotlib, SymPy) que anima las sumas de Darboux en tiempo real con funciones y número de particiones configurables.',
        },
        url: 'https://github.com/micaza-dev/Riemann-Integrable',
        language: 'TeX',
        stars: 1,
        forks: 0,
        tags: ['Matplotlib', 'SymPy', 'Numerical Analysis'],
    },
    {
        name: 'minigrep',
        short: { en: 'A small grep in Rust, with case-insensitive search.', es: 'Un grep pequeño en Rust, con búsqueda sin distinguir mayúsculas.' },
        description: {
            en: 'Command-line grep-like tool built in Rust that searches for a query string within a file, supporting case-sensitive and case-insensitive matching via an environment variable flag. Covers error handling with Result, trait-based abstraction, and unit testing, implemented without external dependencies.',
            es: 'Herramienta de línea de comandos al estilo de grep construida en Rust que busca una cadena dentro de un archivo, con búsqueda sensible o insensible a mayúsculas mediante una variable de entorno. Cubre manejo de errores con Result, abstracción mediante traits y pruebas unitarias, sin dependencias externas.',
        },
        url: 'https://github.com/micaza-dev/minigrep',
        language: 'Rust',
        stars: 0,
        forks: 0,
        tags: ['CLI', 'Systems Programming', 'File I/O'],
    },
    {
        name: 'ODEs-NumMath-Project',
        short: { en: 'ODE solvers and phase plane analysis in Jupyter notebooks.', es: 'Solucionadores de EDO y análisis de plano de fase en Jupyter.' },
        description: {
            en: 'Numerical mathematics project implementing ODE solvers and phase plane analysis using Python\'s scientific stack (NumPy, SciPy, Matplotlib and SymPy) with interactive Jupyter notebooks for visualizing solution trajectories and stability regions.',
            es: 'Proyecto de matemática numérica que implementa solucionadores de EDO y análisis de plano de fase con el stack científico de Python (NumPy, SciPy, Matplotlib y SymPy), con notebooks interactivos de Jupyter para visualizar trayectorias de soluciones y regiones de estabilidad.',
        },
        url: 'https://github.com/micaza-dev/ODEs-NumMath-Project',
        language: 'Python',
        stars: 1,
        forks: 0,
        tags: ['Jupyter','Numerical Methods', 'SciPy', 'Matplotlib'],
    },
]
