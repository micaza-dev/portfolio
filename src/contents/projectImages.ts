const imageModules = import.meta.glob('/public/images/projects/**/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}')

export function getProjectImages(folder: string): string[] {
    const prefix = `/public/images/projects/${folder}/`
    return Object.keys(imageModules)
        .filter(path => path.startsWith(prefix))
        .map(path => `${import.meta.env.BASE_URL}${path.slice('/public/'.length)}`)
        .sort()
}

// La captura `name` (sin extensión) de la carpeta, o la primera por orden alfabético.
export function getProjectImage(folder: string, name?: string): string | undefined {
    const images = getProjectImages(folder)
    if (!name) return images[0]
    return images.find(src => src.slice(src.lastIndexOf('/') + 1).replace(/\.[^.]+$/, '') === name)
}
