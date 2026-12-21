import { spawnSync } from 'cross-spawn'
import fse from 'fs-extra'

spawnSync('nuxt', ['build'], { stdio: 'inherit' })

const file = 'nuxt.config.ts'
const content = fse.readFileSync(file, 'utf-8')
const match = content.match(/ssr:\s*(true|false)/)
const ssr = match ? match[1] === 'true' : null
if (ssr) {
  fse.copySync('.env.example', '.output/.env')
  fse.copySync('run.txt', '.output/run.txt')
}
