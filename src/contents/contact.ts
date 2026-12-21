import type { Localized } from '../i18n/language'

export const contact = {
    email: 'micaza.dev@gmail.com',
    phone: '+34 622 21 60 83',
    location: { en: 'Valencia, Spain', es: 'Valencia, España' } as Localized,
    // PDFs generados desde cv/ con `make` (fuente LaTeX por idioma).
    cvUrl: {
        en: `${import.meta.env.BASE_URL}cv/cv-en.pdf`,
        es: `${import.meta.env.BASE_URL}cv/cv-es.pdf`,
    } as Localized,
    socials: [
        { name: 'GitHub',    url: 'https://github.com/micaza-dev' },
        { name: 'LinkedIn',  url: 'https://www.linkedin.com/in/miguel-cazorla-zamora-073881457/' },
        { name: 'Telegram',  url: 'https://t.me/andr_migue' },
        // Discord oculto hasta tener el ID numérico (discord.com/users/<ID>).
        // { name: 'Discord',   url: 'https://discord.com/users/<ID>' },
    ],
}
