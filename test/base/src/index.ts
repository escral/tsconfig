import type { Item } from './types'
import data from './data.json'

const { promise, resolve } = Promise.withResolvers<Item[]>()

resolve(data.items)

export const grouped = Object.groupBy(await promise, item => item.kind)

// @ts-expect-error strict: implicit any
export function untyped(value) {
    return value
}

// @ts-expect-error no node types by default
export const cwd = process.cwd()

// @ts-expect-error no DOM in base
export const body = document.body


// @ts-expect-error no .ts extensions in imports
export { kinds } from './types.ts'
