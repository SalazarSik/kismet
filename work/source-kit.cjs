'use strict'
const fs = require('node:fs')
const path = require('node:path')
const crypto = require('node:crypto')
const assert = require('node:assert/strict')
const { spawnSync } = require('node:child_process')
const { version } = require('../package.json')

const root = path.resolve(__dirname, '..')
const game = path.join(__dirname, 'v2')
const previous = path.join(game, 'balance', 'next60')
const prior = path.join(game, 'balance', 'next61')
const mapTests = path.join(game, 'balance', 'next62')
const tests = path.join(game, 'balance', 'next63')
const maps = path.join(game, 'balance', 'next64')
const endgame = path.join(tests, 'endgame')
const output = path.join(root, 'outputs')
const standalone = path.join(output, 'Kismet.html')
const site = path.join(output, 'Kismet-' + version + '-PWA')
const sha = (data, format='hex') => crypto.createHash('sha256').update(data).digest(format)
const task = process.argv[2]

function run(cwd, ...args) {
  const result = spawnSync(process.execPath, args, { cwd, stdio: 'inherit' })
  if (result.error) throw result.error
  if (result.status !== 0) throw Error('Komut tamamlanamadı. ' + args.join(' '))
}

function build() {
  fs.mkdirSync(output, {recursive: true})
  fs.mkdirSync(path.join(__dirname, 'iphone', 'web'), {recursive: true})
  run(game, 'build.cjs')
  console.log('outputs/Kismet.html', sha(fs.readFileSync(standalone)))
}

function verify() {
  const get = name => fs.readFileSync(path.join(site, name))
  const meta = JSON.parse(get('surum.json'))
  const page = get('index.html')
  assert.equal(meta.label, version)
  assert.equal(meta.sha, sha(page))
  assert.equal(meta.bytes, page.length)
  assert.ok(page.equals(get('oyun.bin')), 'Güncelleme paketi farklı.')
  const source = page.toString('utf8').split('<script>')[1].split('</script>')[0].replace(/\r\n?/g, '\n')
  assert.ok(source.includes("currentLabel='" + version + "'"))
  assert.ok(source.includes("currentBuild='" + meta.build + "'"))
  assert.ok(!get('sw.js').includes('__IDENTITY__'))
  const policy = 'sha256-' + sha(source, 'base64')
  assert.ok(page.includes(policy) && get('_headers').includes(policy))
  for (const icon of JSON.parse(get('manifest.webmanifest')).icons) {
    assert.ok(get(icon.src).length > 0)
  }
  assert.ok(get('kismet-180.png').length > 0)
  console.log('Sürüm, dosya bütünlüğü, uygulama simgeleri ve güncelleme paketi doğrulandı.')
}

if (task === 'archive') {
  const python = ['python3', 'python', 'py'].find(cmd =>
    spawnSync(cmd, ['-c', 'import sys; sys.exit(sys.version_info < (3, 9))']).status === 0)
  if (!python) throw Error('Kaynak ZIP dosyası için Python 3.9 veya üzeri gerekiyor.')
  const r = spawnSync(python, ['work/source-zip.py'], { cwd: root, stdio: 'inherit' })
  if (r.error) throw r.error
  process.exitCode = r.status ?? 1
} else if (task === 'turns') {
  // This comparison deliberately runs against the archived 5.9 release.
  for (const mode of ['season','month','ledger','tuned']) run(previous, 'sim60.cjs', mode)
  run(previous, 'report60.cjs')
} else {
  assert.ok(['build', 'pwa', 'check', 'ui', 'balance'].includes(task))
  build()
  if (task === 'pwa' || task === 'check') {
    run(path.join(__dirname, 'iphone'), 'package.cjs', version, 'portable')
    verify()
    console.log(path.relative(root, site))
  }
  if (task === 'ui') {
    fs.copyFileSync(standalone, path.join(maps, 'Kismet.html'))
    run(prior, 'game61.cjs', standalone)
    run(prior, 'school-test.cjs', '--fast', '--next64')
    for (const name of ['atlas','relations62','rent']) run(mapTests, name + '.cjs', standalone)
    for (const name of ['mastery','discovery']) run(tests, name + '.cjs', standalone)
    for (const name of ['pins','pitch']) run(maps, name + '.cjs', standalone)
    run(maps, 'places.cjs', standalone, '--shot')
    run(maps, 'tales.cjs', standalone)
    run(maps, 'menus66.cjs', standalone)
    run(maps, 'identity68.cjs', standalone)
    run(maps, 'spark68.cjs', standalone)
  }
  if (task === 'balance') {
    for (const mode of ['free','paid','fixed','noClaims','effort','neglect','rentRetry','cheat','deny','housing','roomIdle','travel','seek','plain']) run(endgame, 'run.cjs', mode)
    run(endgame, 'run.cjs', 'campus')
    run(endgame, 'check.cjs')
    run(endgame, 'report.cjs')
  }
}
