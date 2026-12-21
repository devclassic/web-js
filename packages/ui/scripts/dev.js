import { spawnSync } from 'cross-spawn'
import fse from 'fs-extra'

const file = 'nuxt.config.ts'
const content = fse.readFileSync(file, 'utf-8')
fse.writeFileSync(
  file,
  content.replace(/baseApi:\s*(['"])[^'"]*\1/, "baseApi: 'http://localhost:2222'"),
)

spawnSync('nuxt', ['dev', '-o'], { stdio: 'inherit' })
