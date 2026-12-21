// Skill/brand icons are stored locally in `public/icons/` so the site works offline
// and every icon shares the same visual style.
//
// Source: https://go-skill-icons.vercel.app/api/icons?i=<slug>
// To add a new icon:
//   1. Pick a slug from https://go-skill-icons.vercel.app (e.g. `docker`, `figma`).
//   2. Download the SVG to `public/icons/<slug>.svg`:
//        curl -sL "https://go-skill-icons.vercel.app/api/icons?i=<slug>" \
//             -o public/icons/<slug>.svg
//   3. Add an entry below mapping the display name to the slug.
//
// `prolog.svg` is not in that catalog: it wraps the devicon Prolog logo
// (devicons/devicon v2.16.0) in the same rounded tile as the other icons.

const iconSlugs: Record<string, string> = {
    TypeScript: 'typescript',
    'C#': 'cs',
    'C++': 'cpp',
    C: 'c',
    Rust: 'rust',
    Haskell: 'haskell',
    Prolog: 'prolog',
    Matplotlib: 'matplotlib',
    SciPy: 'scipy',
    Python: 'python',
    TeX: 'latex',
    React: 'react',
    Vite: 'vite',
    CSS: 'css',
    Godot: 'godot',
    Jupyter: 'jupyter',
    Vitest: 'vitest',
    FastAPI: 'fastapi',
    '.NET': 'dotnet',
    MongoDB: 'mongodb',
    PostgreSQL: 'postgresql',
    Docker: 'docker',
    SQL: 'mysql',
    Linux: 'linux',
    GitHub: 'github',
    LinkedIn: 'linkedin',
    Telegram: 'telegram',
    Discord: 'discord',
}

export function getIcon(name: string): string | undefined {
    const slug = iconSlugs[name]
    return slug ? `${import.meta.env.BASE_URL}icons/${slug}.svg` : undefined
}
