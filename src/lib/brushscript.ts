// Intérprete de un subconjunto de BrushScript, el lenguaje de BrushBot-3000
// (https://github.com/micaza-dev/BrushBot-3000/blob/main/docs/brushscript.md).
//
// Soporta Spawn, Respawn, Color, Size, DrawLine, variables (`x <- expr`),
// etiquetas y `GoTo [etiqueta] (condición)`. Fill y Print se aceptan sin efecto.
// Se ejecuta como generador: cada `yield` es un paso visible (una instrucción o
// un píxel), así el hero puede animarlo o ejecutarlo de golpe.

export type Value = number | boolean | string

export interface BrushState {
    x: number
    y: number
    color: string
    size: number
    vars: Record<string, Value>
    // 'x,y' → nombre del color
    pixels: Map<string, string>
}

export interface Step {
    // Línea (0-based) que se está ejecutando; -1 al terminar.
    line: number
    state: BrushState
    // true si el paso es un píxel de un DrawLine (va más rápido que una instrucción).
    pixel?: boolean
    done?: boolean
}

export class BrushError extends Error {
    readonly line: number
    constructor(message: string, line: number) {
        super(message)
        this.name = 'BrushError'
        this.line = line
    }
}

const IDENT = /^[A-Za-z_][A-Za-z0-9_]*$/
const MAX_STEPS = 20000

function tokenize(src: string): string[] {
    const re = /\s*(\d+|"[^"]*"|[A-Za-z_][A-Za-z0-9_]*|\*\*|==|!=|>=|<=|&&|\|\||[-+*/%<>!(),])/y
    const out: string[] = []
    let pos = 0
    while (pos < src.length) {
        re.lastIndex = pos
        const m = re.exec(src)
        if (!m) break
        out.push(m[1])
        pos = re.lastIndex
    }
    const rest = src.slice(pos).trim()
    if (rest) throw new Error(`Símbolo inesperado: ${rest}`)
    return out
}

export function evaluate(src: string, vars: Record<string, Value>): Value {
    const t = tokenize(src)
    let i = 0
    const peek = () => t[i]
    const eat = (x: string) => {
        if (t[i] !== x) throw new Error(`Se esperaba ${x}`)
        i++
    }
    const num = (v: Value) => (typeof v === 'boolean' ? Number(v) : (v as number))

    function primary(): Value {
        const k = t[i++]
        if (k === undefined) throw new Error('Expresión incompleta')
        if (k === '(') {
            const v = and()
            eat(')')
            return v
        }
        if (/^\d/.test(k)) return Number(k)
        if (k.startsWith('"')) return k.slice(1, -1)
        if (k === 'true') return true
        if (k === 'false') return false
        if (k in vars) return vars[k]
        throw new Error(`Variable sin definir: ${k}`)
    }
    function unary(): Value {
        if (peek() === '-') { i++; return -num(unary()) }
        if (peek() === '!') { i++; return !unary() }
        return primary()
    }
    function pow(): Value {
        const a = unary()
        if (peek() === '**') { i++; return num(a) ** num(pow()) }
        return a
    }
    function mul(): Value {
        let a = pow()
        while (peek() === '*' || peek() === '/' || peek() === '%') {
            const op = t[i++]
            const b = num(pow())
            a = op === '*' ? num(a) * b : op === '/' ? Math.trunc(num(a) / b) : num(a) % b
        }
        return a
    }
    function add(): Value {
        let a = mul()
        while (peek() === '+' || peek() === '-') {
            const op = t[i++]
            const b = num(mul())
            a = op === '+' ? num(a) + b : num(a) - b
        }
        return a
    }
    function cmp(): Value {
        const a = add()
        const op = peek()
        if (op === '==' || op === '!=' || op === '>=' || op === '<=' || op === '>' || op === '<') {
            i++
            const b = add()
            switch (op) {
                case '==': return a === b
                case '!=': return a !== b
                case '>=': return num(a) >= num(b)
                case '<=': return num(a) <= num(b)
                case '>': return num(a) > num(b)
                default: return num(a) < num(b)
            }
        }
        return a
    }
    // En BrushScript `||` tiene más precedencia que `&&`.
    function or(): Value {
        let a = cmp()
        while (peek() === '||') { i++; const b = cmp(); a = Boolean(a) || Boolean(b) }
        return a
    }
    function and(): Value {
        let a = or()
        while (peek() === '&&') { i++; const b = or(); a = Boolean(a) && Boolean(b) }
        return a
    }

    const v = and()
    if (i < t.length) throw new Error(`Sobra: ${t.slice(i).join(' ')}`)
    return v
}

function splitArgs(s: string): string[] {
    const out: string[] = []
    let depth = 0
    let cur = ''
    let quoted = false
    for (const c of s) {
        if (c === '"') quoted = !quoted
        if (!quoted && c === '(') depth++
        if (!quoted && c === ')') depth--
        if (!quoted && c === ',' && depth === 0) {
            out.push(cur)
            cur = ''
        } else {
            cur += c
        }
    }
    if (cur.trim()) out.push(cur)
    return out
}

export function* run(source: string, cols: number, rows: number): Generator<Step> {
    const lines = source.split('\n')
    const labels: Record<string, number> = {}
    lines.forEach((l, n) => {
        if (IDENT.test(l.trim())) labels[l.trim()] = n
    })

    const state: BrushState = { x: 0, y: 0, color: 'Transparent', size: 1, vars: {}, pixels: new Map() }

    const paint = () => {
        if (state.color === 'Transparent') return
        const r = (state.size - 1) / 2
        for (let dx = -r; dx <= r; dx++) {
            for (let dy = -r; dy <= r; dy++) {
                const px = state.x + dx
                const py = state.y + dy
                if (px >= 0 && py >= 0 && px < cols && py < rows) state.pixels.set(`${px},${py}`, state.color)
            }
        }
    }

    let pc = 0
    let steps = 0
    while (pc < lines.length) {
        const line = lines[pc].trim()
        let next = pc + 1
        if (!line || labels[line] === pc) {
            pc = next
            continue
        }
        if (++steps > MAX_STEPS) throw new BrushError('Demasiados pasos: ¿un bucle sin salida?', pc)

        const at = pc
        const fail = (e: unknown): never => {
            throw e instanceof BrushError ? e : new BrushError(e instanceof Error ? e.message : String(e), at)
        }
        const moveTo = (x: number, y: number) => {
            if (x < 0 || y < 0 || x >= cols || y >= rows) {
                throw new BrushError(`BrushBot se sale del lienzo en (${x}, ${y})`, at)
            }
            state.x = x
            state.y = y
        }

        yield { line: pc, state }

        let m: RegExpExecArray | null
        try {
            if ((m = /^([A-Za-z_][A-Za-z0-9_]*)\s*<-\s*(.+)$/.exec(line))) {
                state.vars[m[1]] = evaluate(m[2], state.vars)
            } else if ((m = /^GoTo\s*\[\s*([A-Za-z_][A-Za-z0-9_]*)\s*\]\s*\((.*)\)$/.exec(line))) {
                if (!(m[1] in labels)) throw new Error(`Etiqueta desconocida: ${m[1]}`)
                if (evaluate(m[2], state.vars)) next = labels[m[1]]
            } else if ((m = /^([A-Za-z]+)\s*\((.*)\)$/.exec(line))) {
                const a = splitArgs(m[2]).map(s => evaluate(s, state.vars))
                const n = (k: number) => Number(a[k])
                switch (m[1]) {
                    case 'Spawn':
                    case 'Respawn':
                        moveTo(n(0), n(1))
                        break
                    case 'Color':
                        state.color = String(a[0])
                        break
                    case 'Size':
                        state.size = n(0) % 2 ? n(0) : Math.max(1, n(0) - 1)
                        break
                    case 'DrawLine':
                        paint()
                        for (let s = 0; s < n(2); s++) {
                            moveTo(state.x + n(0), state.y + n(1))
                            paint()
                            yield { line: pc, state, pixel: true }
                        }
                        break
                    case 'Fill':
                    case 'Print':
                        break
                    default:
                        throw new Error(`Instrucción no disponible en la web: ${m[1]}`)
                }
            } else {
                throw new Error(`Línea no válida: ${line}`)
            }
        } catch (e) {
            fail(e)
        }
        pc = next
    }
    yield { line: -1, state, done: true }
}

// Ejecuta hasta el final y devuelve el estado (para el modo sin animación y los tests).
export function runToEnd(source: string, cols: number, rows: number): BrushState {
    let last: Step | undefined
    for (const step of run(source, cols, rows)) last = step
    return last!.state
}

// El programa del hero: pinta MIGUEL en un lienzo de 38 × 9.
// Cada etiqueta nombra la letra que se dibuja debajo.
export const NAME_PROGRAM = [
    'Spawn(1, 7)',
    'Color("Black")',
    'M',
    'DrawLine(0, -1, 6)',
    'DrawLine(1, 1, 2)',
    'DrawLine(1, -1, 2)',
    'DrawLine(0, 1, 6)',
    'x <- 8',
    'I',
    'Respawn(x, 1)',
    'DrawLine(1, 0, 2)',
    'Respawn(x + 1, 1)',
    'DrawLine(0, 1, 6)',
    'Respawn(x, 7)',
    'DrawLine(1, 0, 2)',
    'x <- x + 5',
    'G',
    'Respawn(x + 4, 1)',
    'DrawLine(-1, 0, 4)',
    'DrawLine(0, 1, 6)',
    'DrawLine(1, 0, 4)',
    'DrawLine(0, -1, 3)',
    'DrawLine(-1, 0, 2)',
    'x <- x + 7',
    'U',
    'Respawn(x, 1)',
    'DrawLine(0, 1, 6)',
    'DrawLine(1, 0, 4)',
    'DrawLine(0, -1, 6)',
    'x <- x + 7',
    'E',
    'Respawn(x + 3, 1)',
    'DrawLine(-1, 0, 3)',
    'DrawLine(0, 1, 6)',
    'DrawLine(1, 0, 3)',
    'Respawn(x, 4)',
    'DrawLine(1, 0, 2)',
    'x <- x + 6',
    'L',
    'Respawn(x, 1)',
    'DrawLine(0, 1, 6)',
    'DrawLine(1, 0, 3)',
].join('\n')

export const NAME_COLS = 38
export const NAME_ROWS = 9
