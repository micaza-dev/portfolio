// Ancla de un proyecto destacado: 'BrushBot-3000' → 'brushbot-3000', 'Mistborn Maze' → 'mistborn-maze'.
export function projectId(name: string) {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}
