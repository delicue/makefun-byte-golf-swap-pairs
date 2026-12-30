import { readdirSync, readFileSync, writeFileSync } from 'node:fs'

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input'
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output'
const name = readdirSync(inputDir)[0]
writeFileSync(
  `${outputDir}/${name.slice(0, -2)}out`,
  readFileSync(`${inputDir}/${name}`, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'),
)
