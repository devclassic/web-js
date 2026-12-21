import { spawnSync } from 'cross-spawn'
import fse from 'fs-extra'

spawnSync('nuxt', ['build'], { stdio: 'inherit' })

fse.copySync('.env.example', '.output/.env')
fse.copySync('run.txt', '.output/run.txt')
