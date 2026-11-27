import { readFileSync } from 'node:fs'

export const pkg = JSON.parse(readFileSync(`${process.cwd()}/package.json`, 'utf8'))

// @ts-expect-error no DOM in cli
export const body = document.body
