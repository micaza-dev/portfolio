import { useEffect, useMemo, useRef, useState } from 'react'
import './BrushScript.css'
import { BrushError, run, type Step } from '../../lib/brushscript'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useThemeVersion } from '../../hooks/useThemeVersion'

interface BrushScriptProps {
    source: string
    cols: number
    rows: number
    // Lado máximo de un píxel en px; baja si no cabe.
    maxCell?: number
    // ms por píxel; una instrucción tarda el triple.
    speed?: number
    labels: {
        canvas: string
        code: string
        running: (line: number) => string
        done: (pixels: number) => string
        error: (line: number, message: string) => string
        replay: string
    }
}

interface View {
    line: number
    x: number
    y: number
    pixels: Map<string, string>
    done: boolean
    error: { line: number; message: string } | null
}

const EMPTY: View = { line: -1, x: 0, y: 0, pixels: new Map(), done: false, error: null }

// Colores de BrushBot → tokens de Lienzo, para que el dibujo siga al tema.
const PALETTE: Record<string, string> = {
    Black: '--tinta',
    Blue: '--cobalto',
    Yellow: '--cursor',
    Orange: '--cursor',
    White: '--lamina',
}

function snapshot(step: Step | undefined): View {
    if (!step) return { ...EMPTY, done: true }
    return {
        line: step.line,
        x: step.state.x,
        y: step.state.y,
        pixels: new Map(step.state.pixels),
        done: Boolean(step.done),
        error: null,
    }
}

function asError(e: unknown) {
    return e instanceof BrushError ? { line: e.line, message: e.message } : { line: -1, message: String(e) }
}

function highlight(line: string) {
    if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(line.trim())) return <span className='brush__label'>{line}</span>
    return line.split(/("[^"]*")/).map((part, i) =>
        part.startsWith('"') ? <span key={i} className='brush__string'>{part}</span> : part,
    )
}

export default function BrushScript({ source, cols, rows, maxCell = 16, speed = 28, labels }: BrushScriptProps) {
    const reduced = useReducedMotion()
    const themeVersion = useThemeVersion()
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const wrapRef = useRef<HTMLDivElement>(null)
    const codeRef = useRef<HTMLPreElement>(null)
    const lines = useMemo(() => source.split('\n'), [source])
    const [view, setView] = useState<View>(EMPTY)
    const [runId, setRunId] = useState(0)
    const [cell, setCell] = useState(maxCell)

    // El píxel se adapta al ancho disponible.
    useEffect(() => {
        const wrap = wrapRef.current
        if (!wrap) return
        const observer = new ResizeObserver(([entry]) => {
            setCell(Math.max(4, Math.min(maxCell, Math.floor(entry.contentRect.width / cols))))
        })
        observer.observe(wrap)
        return () => observer.disconnect()
    }, [cols, maxCell])

    // Ejecuta el programa: animado, o de golpe con movimiento reducido.
    useEffect(() => {
        const steps = run(source, cols, rows)
        let timer: number | undefined
        let cancelled = false

        if (reduced) {
            let last: Step | undefined
            try {
                for (const step of steps) last = step
                setView(snapshot(last))
            } catch (e) {
                setView({ ...snapshot(last), done: true, error: asError(e) })
            }
            return
        }

        const tick = () => {
            if (cancelled) return
            let result: IteratorResult<Step>
            try {
                result = steps.next()
            } catch (e) {
                setView(v => ({ ...v, done: true, error: asError(e) }))
                return
            }
            if (result.done) return
            setView(snapshot(result.value))
            if (!result.value.done) timer = window.setTimeout(tick, result.value.pixel ? speed : speed * 3)
        }
        setView(EMPTY)
        timer = window.setTimeout(tick, 500)
        return () => {
            cancelled = true
            window.clearTimeout(timer)
        }
    }, [source, cols, rows, speed, reduced, runId])

    // Pinta la cuadrícula, los píxeles y el cabezal con los colores del tema.
    useEffect(() => {
        const canvas = canvasRef.current
        const ctx = canvas?.getContext('2d')
        if (!canvas || !ctx) return
        const css = getComputedStyle(canvas)
        const color = (token: string) => css.getPropertyValue(token).trim()
        const w = cols * cell
        const h = rows * cell
        const dpr = window.devicePixelRatio || 1
        canvas.width = w * dpr
        canvas.height = h * dpr
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

        ctx.fillStyle = color('--lamina')
        ctx.fillRect(0, 0, w, h)
        ctx.strokeStyle = color('--rejilla')
        ctx.lineWidth = 1
        ctx.beginPath()
        for (let x = 0; x <= cols; x++) {
            ctx.moveTo(x * cell + 0.5, 0)
            ctx.lineTo(x * cell + 0.5, h)
        }
        for (let y = 0; y <= rows; y++) {
            ctx.moveTo(0, y * cell + 0.5)
            ctx.lineTo(w, y * cell + 0.5)
        }
        ctx.stroke()

        for (const [key, name] of view.pixels) {
            const [x, y] = key.split(',').map(Number)
            ctx.fillStyle = PALETTE[name] ? color(PALETTE[name]) : name
            ctx.fillRect(x * cell, y * cell, cell, cell)
        }

        if (!view.done) {
            const stroke = Math.max(2, cell / 5)
            ctx.strokeStyle = color('--cursor')
            ctx.lineWidth = stroke
            ctx.strokeRect(view.x * cell + stroke / 2, view.y * cell + stroke / 2, cell - stroke, cell - stroke)
        }
    }, [view, cols, rows, cell, themeVersion])

    // Mantiene visible la línea actual moviendo solo el panel, nunca la página.
    useEffect(() => {
        const box = codeRef.current
        const el = view.line >= 0 ? (box?.children[view.line] as HTMLElement | undefined) : undefined
        if (!box || !el) return
        box.scrollTop = Math.max(0, el.offsetTop - box.clientHeight / 2 + el.offsetHeight / 2)
    }, [view.line])

    const status = view.error
        ? labels.error(view.error.line + 1, view.error.message)
        : view.done
            ? labels.done(view.pixels.size)
            : view.line >= 0 ? labels.running(view.line + 1) : ''

    return (
        <div className='brush'>
            <pre className='brush__code' ref={codeRef} aria-label={labels.code} tabIndex={0}>
                {lines.map((line, n) => (
                    <div key={n} className={`brush__line${n === view.line ? ' is-current' : ''}`}>
                        <span className='brush__num' aria-hidden='true'>{n + 1}</span>
                        <code>{highlight(line)}</code>
                    </div>
                ))}
            </pre>

            <div className='brush__stage' ref={wrapRef}>
                <canvas
                    ref={canvasRef}
                    className='brush__canvas'
                    role='img'
                    aria-label={labels.canvas}
                    style={{ width: cols * cell, height: rows * cell }}
                />
                <div className='brush__meta'>
                    <span aria-live='polite'>{status}</span>
                    <button type='button' className='brush__replay' onClick={() => setRunId(n => n + 1)}>
                        {labels.replay}
                    </button>
                </div>
            </div>
        </div>
    )
}
