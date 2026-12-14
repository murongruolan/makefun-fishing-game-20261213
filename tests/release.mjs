import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join } from 'node:path'

const read = path => readFileSync(path)
const hash = b => createHash('sha256').update(b).digest('hex')
const kit = '../kit/best-fishing-game-20261213-1200-kit'
const vendor = 'vendor/makefun-game.ts'
const original = read(join(kit,'starter',vendor))
assert.ok(original.equals(read(vendor)))
assert.equal(hash(original),'dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129')
console.log('vendor matches:',hash(original))

const [one='out',two='../tools/build-v3_0-repeat'] = process.argv.slice(2)
const bytes = read(join(one,'dossier.json'))
assert.ok(bytes.equals(read(join(two,'dossier.json'))))
const dossier = JSON.parse(bytes)
console.log('both builds:',hash(bytes))
const headers = [...dossier.text.matchAll(/^### (game\/[^\s]+) /gm)].map(m => m[1])
const files = readdirSync('game',{recursive:true,withFileTypes:true})
  .filter(e => e.isFile())
  .map(e => join(e.parentPath,e.name).replaceAll('\\','/'))
assert.deepEqual([...headers].sort(),[...files].sort())
assert.equal(headers[0],'game/index.html')
assert.equal(headers[1],'game/src/main.js')
const imports = [...read(headers[1]).toString().matchAll(/^import .*?'\.\/(.*?)'/gm)]
  .slice(0,15).map(match => 'game/src/'+match[1])
assert.equal(imports.length,15)
assert.deepEqual(headers.slice(2,17),imports)
let total = 0
for (const file of files) {
  const content = read(file)
  total += content.length
  const lines = content.toString().trimEnd().split('\n').length
  assert.ok(lines>=50 && lines<=150,file+' lines: '+lines)
  const min = imports.includes(file) ? 2000 : 1500
  assert.ok(content.length>=min && content.length<=4500,file+' bytes: '+content.length)
  assert.ok(dossier.text.includes(content.toString().trimEnd()),'missing source: '+file)
}
assert.ok(total>=130000 && total<=158000,total)
const modules = files.filter(name => name.endsWith('.js'))
assert.ok(modules.length>=77 && modules.length<=82)
assert.ok(Buffer.byteLength(dossier.text)<=163840)
console.log(files.length,'full sources,',total,'bytes, 0 truncated; DFS first 15 verified')
const shots = JSON.parse(read('shots.json'))
assert.deepEqual(shots.map(s=>s.query),['?plate=fight','?plate=atlas','?plate=shop','?plate=log'])
assert.deepEqual(readdirSync('screenshots').sort(),shots.map(s=>s.name))
for (const s of shots) {
  const image = read(join('screenshots',s.name))
  assert.ok(image.length<=230000)
  console.log(s.name,image.length,hash(image))
}
