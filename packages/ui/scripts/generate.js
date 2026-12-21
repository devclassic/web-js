import { spawnSync } from 'cross-spawn'
import fse from 'fs-extra'

const file = 'nuxt.config.ts'
const content = fse.readFileSync(file, 'utf-8')
const match = content.match(/ssr:\s*(true|false)/)
const ssr = match ? match[1] === 'true' : null
if (!ssr) {
  fse.writeFileSync(file, content.replace(/baseApi:\s*(['"])[^'"]*\1/, "baseApi: ''"))
}

spawnSync('nuxt', ['generate'], { stdio: 'inherit' })
