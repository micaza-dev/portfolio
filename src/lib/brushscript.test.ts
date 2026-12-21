import { describe, expect, it } from 'vitest'
import { BrushError, NAME_COLS, NAME_PROGRAM, NAME_ROWS, evaluate, run, runToEnd } from './brushscript'

function render(pixels: Map<string, string>, cols: number, rows: number) {
    const out: string[] = []
    for (let y = 0; y < rows; y++) {
        let row = ''
        for (let x = 0; x < cols; x++) row += pixels.has(`${x},${y}`) ? '#' : '.'
        out.push(row)
    }
    return out.join('\n')
}

describe('programa del nombre', () => {
    it('pinta MIGUEL con 90 píxeles negros', () => {
        const state = runToEnd(NAME_PROGRAM, NAME_COLS, NAME_ROWS)
        expect(state.pixels.size).toBe(90)
        expect([...state.pixels.values()].every(c => c === 'Black')).toBe(true)
        expect(render(state.pixels, NAME_COLS, NAME_ROWS)).toBe([
            '......................................',
            '.#...#..###..#####..#...#..####..#....',
            '.##.##...#...#......#...#..#.....#....',
            '.#.#.#...#...#......#...#..#.....#....',
            '.#...#...#...#.###..#...#..###...#....',
            '.#...#...#...#...#..#...#..#.....#....',
            '.#...#...#...#...#..#...#..#.....#....',
            '.#...#..###..#####..#####..####..####.',
            '......................................',
        ].join('\n'))
    })

    it('marca la línea en ejecución y termina con line = -1', () => {
        const steps = [...run(NAME_PROGRAM, NAME_COLS, NAME_ROWS)]
        expect(steps[0].line).toBe(0)
        expect(steps.at(-1)).toMatchObject({ line: -1, done: true })
        // Las etiquetas (M, I, G…) no son pasos.
        expect(steps.some(s => s.line === 2)).toBe(false)
    })
})

describe('control de flujo', () => {
    it('repite con GoTo mientras la condición es cierta', () => {
        const src = ['Spawn(0, 0)', 'Color("Blue")', 'n <- 0', 'bucle', 'n <- n + 1', 'DrawLine(1, 0, 1)', 'GoTo [bucle] (n < 5)'].join('\n')
        const state = runToEnd(src, 10, 1)
        expect(state.vars.n).toBe(5)
        expect(state.x).toBe(5)
        expect(state.pixels.size).toBe(6)
    })

    it('con Transparent mueve sin pintar', () => {
        const state = runToEnd('Spawn(0, 0)\nColor("Transparent")\nDrawLine(1, 0, 3)', 5, 1)
        expect(state.pixels.size).toBe(0)
        expect(state.x).toBe(3)
    })
})

describe('expresiones', () => {
    it('|| tiene más precedencia que &&', () => {
        // (true || false) && false
        expect(evaluate('true || false && false', {})).toBe(false)
    })

    it('respeta la aritmética y la potencia', () => {
        expect(evaluate('2 ** 3 % 5', {})).toBe(3)
        expect(evaluate('7 / 2', {})).toBe(3)
        expect(evaluate('-(1 + 2) * 2', {})).toBe(-6)
        expect(evaluate('x + 1 ', { x: 4 })).toBe(5)
    })
})

describe('errores', () => {
    it('falla al salirse del lienzo, indicando la línea', () => {
        const run = () => runToEnd('Spawn(0, 0)\nColor("Black")\nDrawLine(-1, 0, 1)', 4, 4)
        expect(run).toThrow(BrushError)
        try {
            run()
        } catch (e) {
            expect((e as BrushError).line).toBe(2)
            expect((e as BrushError).message).toContain('(-1, 0)')
        }
    })

    it('falla con una variable sin definir', () => {
        expect(() => runToEnd('Spawn(y, 0)', 4, 4)).toThrow('Variable sin definir: y')
    })
})
