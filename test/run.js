import { spawnSync } from 'node:child_process'
import { readdirSync } from 'node:fs'
import { join } from 'node:path'

const dir = import.meta.dirname
let failed = false

for (const preset of readdirSync(dir, { withFileTypes: true }).filter(entry => entry.isDirectory()).map(entry => entry.name)) {
    const bin = preset === 'vue' ? 'vue-tsc' : 'tsc'
    const result = spawnSync('pnpm', ['exec', bin, '-p', join(dir, preset), '--noEmit'], { stdio: 'inherit' })

    console.log(`${result.status === 0 ? 'ok  ' : 'FAIL'} ${preset}`)
    failed ||= result.status !== 0
}

process.exit(failed ? 1 : 0)
