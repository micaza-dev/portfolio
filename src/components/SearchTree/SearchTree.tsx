import { useState } from 'react'
import './SearchTree.css'
import { useLanguage } from '../../i18n/language'

// Nivel 1 de closed-world, "The endless corridor" (levels/01-clause-order.pl).
// La consulta es room(treasure); la única herramienta es mover una cláusula.

type Status = 'goal' | 'loop' | 'fail' | 'untried' | 'success'

interface Node {
    goal: string
    status: Status
    // Clave de la nota en t.searchTree.notes
    note?: 'loop' | 'torch' | 'untried' | 'mismatch' | 'bind' | 'treasure'
    children?: Node[]
}

const ORIGINAL_PROGRAM = [
    'room(X) :- room(Y), door(Y, X).',
    'room(entrance).',
    'door(entrance, treasure).',
]

const MOVED_PROGRAM = [
    'room(entrance).',
    'room(X) :- room(Y), door(Y, X).',
    'door(entrance, treasure).',
]

// Con el orden original, room/1 se llama a sí misma antes de probar el hecho:
// el pasillo no termina y la antorcha (20 pasos) se apaga.
const ORIGINAL_TREE: Node = {
    goal: '?- room(treasure)',
    status: 'goal',
    children: [
        {
            goal: 'room(Y1), door(Y1, treasure)',
            status: 'loop',
            children: [
                {
                    goal: 'room(Y2), door(Y2, Y1), …',
                    status: 'loop',
                    children: [
                        {
                            goal: 'room(Y3), door(Y3, Y2), …',
                            status: 'loop',
                            note: 'loop',
                            children: [{ goal: '…', status: 'fail', note: 'torch' }],
                        },
                    ],
                },
            ],
        },
        { goal: 'room(entrance)', status: 'untried', note: 'untried' },
    ],
}

// Con el hecho arriba, el primer intento falla en seguida y el segundo llega.
const MOVED_TREE: Node = {
    goal: '?- room(treasure)',
    status: 'goal',
    children: [
        { goal: 'room(entrance)', status: 'fail', note: 'mismatch' },
        {
            goal: 'room(Y), door(Y, treasure)',
            status: 'goal',
            children: [
                {
                    goal: 'door(entrance, treasure)',
                    status: 'goal',
                    note: 'bind',
                    children: [{ goal: 'true', status: 'success', note: 'treasure' }],
                },
            ],
        },
    ],
}

function TreeNode({ node }: { node: Node }) {
    const { t } = useLanguage()
    return (
        <li className={`tree__node tree__node--${node.status}`}>
            <span className='tree__row'>
                <span className='tree__mark' aria-hidden='true' />
                <code className='tree__goal'>{node.goal}</code>
                {node.note && <span className='tree__note'>{t.searchTree.notes[node.note]}</span>}
            </span>
            {node.children && (
                <ul className='tree__children'>
                    {node.children.map((child, i) => <TreeNode key={i} node={child} />)}
                </ul>
            )}
        </li>
    )
}

export default function SearchTree() {
    const { t } = useLanguage()
    const [moved, setMoved] = useState(false)
    const program = moved ? MOVED_PROGRAM : ORIGINAL_PROGRAM
    const tree = moved ? MOVED_TREE : ORIGINAL_TREE

    return (
        <figure className='search-tree'>
            <div className='search-tree__panel'>
                <div className='search-tree__header'>
                    <p className='search-tree__level'>{t.searchTree.level}</p>
                    <div className='search-tree__switch' role='group' aria-label={t.searchTree.switchLabel}>
                        <button type='button' aria-pressed={!moved} onClick={() => setMoved(false)}>
                            {t.searchTree.original}
                        </button>
                        <button type='button' aria-pressed={moved} onClick={() => setMoved(true)}>
                            {t.searchTree.moved}
                        </button>
                    </div>
                </div>

                <div className='search-tree__body'>
                    <ol className='search-tree__program' aria-label={t.searchTree.program}>
                        {program.map(line => (
                            <li key={line} className={moved && line === 'room(entrance).' ? 'is-moved' : undefined}>
                                <code>{line}</code>
                            </li>
                        ))}
                    </ol>

                    <ul className='tree' aria-live='polite'>
                        <TreeNode node={tree} />
                    </ul>
                </div>
            </div>
            <figcaption className='search-tree__caption'>
                {moved ? t.searchTree.captionMoved : t.searchTree.captionOriginal}
            </figcaption>
        </figure>
    )
}
