# @escral/tsconfig

Shared `tsconfig` presets for TypeScript 6. They are for type-checking only: every preset sets `noEmit` and none
sets `outDir` or `rootDir`, so build with a bundler (tsdown, Vite) or run the code with Bun, not with `tsc`.

```bash
pnpm add -D @escral/tsconfig
```

```json
{
    "extends": "@escral/tsconfig/lib",
    "include": ["src", "tests"]
}
```

| Preset    | For                    | Adds to `base`                                         |
|-----------|------------------------|--------------------------------------------------------|
| `base`    | anything               | strict, ES2024, bundler resolution, `verbatimModuleSyntax` |
| `browser` | browser apps           | `DOM`                                                  |
| `cli`     | Node scripts and CLIs  | `@types/node`                                          |
| `lib`     | published packages     | `DOM`, `isolatedDeclarations`                          |
| `vue`     | Vue + Vite apps        | `browser` + `@types/node`, `vite/client`, Vue JSX      |

Type-check with `tsc` (or `vue-tsc`), which only reports errors. `lib` enables `isolatedDeclarations`, so
exported functions need explicit return types and tsdown can generate `.d.ts` without the TypeScript compiler.

TypeScript 6 no longer picks up every `@types/*` package. `cli` and `vue` list `node` in `types`; with `lib` add it
yourself when the package uses Node APIs:

```json
{
    "extends": "@escral/tsconfig/lib",
    "compilerOptions": {
        "types": ["node"]
    }
}
```

## Bun

```bash
bun add -d @escral/tsconfig @types/bun typescript
```

```json
{
    "extends": "@escral/tsconfig/cli",
    "compilerOptions": {
        "types": ["bun"]
    }
}
```

`@types/bun` includes the Node types.
