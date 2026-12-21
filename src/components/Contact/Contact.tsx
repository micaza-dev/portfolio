import { useRef, useState } from 'react'
import './Contact.css'
import Section from '../Section/Section'
import Button from '../Button/Button'
import { contact } from '../../contents/contact'
import { useLanguage } from '../../i18n/language'

type Copied = 'email' | 'phone' | null

// Selecciona el texto del elemento para que se pueda copiar a mano.
function select(el: HTMLElement | null) {
    if (!el) return
    const range = document.createRange()
    range.selectNodeContents(el)
    const selection = getSelection()
    selection?.removeAllRanges()
    selection?.addRange(range)
}

export default function Contact() {
    const { t, l, lang } = useLanguage()
    const [copied, setCopied] = useState<Copied>(null)
    const [fallback, setFallback] = useState(false)
    const emailRef = useRef<HTMLSpanElement>(null)
    const phoneRef = useRef<HTMLSpanElement>(null)

    async function copy(kind: Exclude<Copied, null>) {
        const value = kind === 'email' ? contact.email : contact.phone
        try {
            await navigator.clipboard.writeText(value)
            setFallback(false)
            setCopied(kind)
            window.setTimeout(() => setCopied(c => (c === kind ? null : c)), 2500)
        } catch {
            // Sin permiso para el portapapeles: se deja seleccionado.
            select(kind === 'email' ? emailRef.current : phoneRef.current)
            setFallback(true)
            setCopied(null)
        }
    }

    const status = fallback ? t.contact.selected : copied === 'email' ? t.contact.emailCopied : copied === 'phone' ? t.contact.phoneCopied : ''

    return (
        <Section id='contacto' title={t.sections.contact} className='contact'>
            <p className='contact__lead'>{t.contact.lead}</p>

            <div className='contact__email-block'>
                <span className='contact__email' ref={emailRef}>{contact.email}</span>
                <div className='contact__actions'>
                    <Button onClick={() => copy('email')}>{t.contact.copyEmail}</Button>
                    <Button variant='quiet' href={`mailto:${contact.email}`}>{t.contact.writeEmail}</Button>
                    <Button variant='quiet' href={l(contact.cvUrl)} download={`Miguel-Cazorla-Zamora-CV-${lang}.pdf`}>
                        {t.downloadCv}
                    </Button>
                </div>
                <p className='contact__status' aria-live='polite'>{status}</p>
            </div>

            <dl className='contact__details'>
                <div className='contact__row'>
                    <dt>{t.contact.phone}</dt>
                    <dd>
                        <span ref={phoneRef}>{contact.phone}</span>
                        <button type='button' className='contact__inline' onClick={() => copy('phone')}>
                            {t.contact.copy}
                        </button>
                    </dd>
                </div>
                <div className='contact__row'>
                    <dt>{t.contact.location}</dt>
                    <dd>{l(contact.location)}</dd>
                </div>
                <div className='contact__row'>
                    <dt>{t.contact.elsewhere}</dt>
                    <dd className='contact__socials'>
                        {contact.socials.map(s => (
                            <a key={s.name} href={s.url} target='_blank' rel='noopener noreferrer'>{s.name}</a>
                        ))}
                    </dd>
                </div>
            </dl>
        </Section>
    )
}
