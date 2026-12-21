import type { ReactNode } from 'react'
import './Button.css'

interface ButtonProps {
    // primary: la acción para la que existe la sección, una por vista. quiet: el resto.
    variant?: 'primary' | 'quiet'
    href?: string
    download?: string
    external?: boolean
    onClick?: () => void
    children: ReactNode
    className?: string
}

export default function Button({ variant = 'primary', href, download, external, onClick, children, className = '' }: ButtonProps) {
    const cls = `btn btn--${variant} ${className}`.trim()
    if (href) {
        return (
            <a
                className={cls}
                href={href}
                download={download}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
            >
                {children}
            </a>
        )
    }
    return (
        <button type='button' className={cls} onClick={onClick}>
            {children}
        </button>
    )
}
