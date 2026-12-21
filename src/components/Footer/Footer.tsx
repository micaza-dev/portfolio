import './Footer.css'
import { useLanguage } from '../../i18n/language'

const SOURCE_URL = 'https://github.com/micaza-dev/portfolio'

export default function Footer() {
    const { t } = useLanguage()
    return (
        <footer className='footer'>
            <div className='footer__inner'>
                <p>© {new Date().getFullYear()} Miguel Cazorla Zamora</p>
                <p>
                    {t.footer.builtWith}{' '}
                    <a href={SOURCE_URL} target='_blank' rel='noopener noreferrer'>{t.footer.source}</a>
                </p>
            </div>
        </footer>
    )
}
