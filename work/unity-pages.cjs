// The two games share a Pages origin. Isolate just Unity's storage bridge,
// keeping the original WebGL distribution byte-identical for other hosts.
const fs = require('node:fs')
const path = require('node:path')
const crypto = require('node:crypto')
const assert = require('node:assert/strict')
const src = path.resolve(__dirname, '../unity')
const out = path.resolve(__dirname, '../outputs/pages/unity')
const read = file => fs.readFileSync(path.join(src, file), 'utf8')
const copy = file => fs.copyFileSync(path.join(src, file), path.join(out, file))
const files = fs.readdirSync(path.join(src, 'Build'))
const entry = ending => {
  const names = files.filter(name => name.endsWith(ending))
  assert.equal(names.length, 1, 'Expected one ' + ending)
  return names[0]
}
const framework = entry('.framework.js')
let code = read('Build/' + framework)
for (const action of ['getItem', 'setItem', 'removeItem']) {
  const original = 'localStorage.' + action + '(UTF8ToString(key)'
  assert.equal(code.split(original).length, 2, 'Review Unity save bridge for ' + action)
  code = code.replace(original, 'localStorage.' + action + '("kismet-unity:" + UTF8ToString(key)')
}
const isolated = crypto.createHash('md5').update(code).digest('hex') + '.framework.js'
fs.mkdirSync(path.join(out, 'Build'), {recursive: true})
fs.writeFileSync(path.join(out, 'Build', isolated), code)
const player = ['.loader.js', '.data', '.wasm'].map(entry)
for (const name of player) copy('Build/' + name)
for (const name of ['index.html', 'sw.js']) {
  const text = read(name).replaceAll(framework, isolated)
  for (const file of [...player, isolated]) assert(text.includes(file), 'Missing ' + file + ' in ' + name)
  fs.writeFileSync(path.join(out, name), text)
}
for (const name of ['manifest.webmanifest', 'istanbul.webp', 'kismet.svg',
  'kismet-180.png', 'kismet-192.png', 'kismet-512.png']) copy(name)
console.log('Unity Pages', player, isolated)
