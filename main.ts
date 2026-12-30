import { readdirSync, readFileSync, writeFileSync } from 'node:fs'

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input'
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output'
const name = readdirSync(inputDir).find((file) => file.endsWith('.in'))!
const text = readFileSync(`${inputDir}/${name}`, 'utf8')
writeFileSync(`${outputDir}/${name.slice(0, -3)}.out`, text.replace(/([^\n])([^\n])/gu, '$2$1'))
