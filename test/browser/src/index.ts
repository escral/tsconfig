for (const element of document.querySelectorAll('a')) {
    element.href = '#'
}

// @ts-expect-error no node types in browser
export const cwd = process.cwd()
