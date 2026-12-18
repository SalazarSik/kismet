'use strict'
// One game page only. Node's loopback listener also works inside Codespaces.
const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')
const { spawnSync } = require('node:child_process')
const game = path.join(__dirname, 'v2')
const file = path.join(__dirname, '..', 'outputs', 'Kismet.html')
function build() {
  const child = spawnSync(process.execPath, [path.join(__dirname, 'source-kit.cjs'), 'build'], {cwd:game, stdio:'inherit'})
  if (child.error) throw child.error
  if (child.status !== 0) throw Error('Derleme başarısız oldu.')
  return fs.readFileSync(file)
}
function preview() {
  const server = http.createServer((req, res) => {
    res.setHeader('Cache-Control', 'no-store')
    res.setHeader('X-Content-Type-Options', 'nosniff')
    if (!['GET','HEAD'].includes(req.method)) return res.writeHead(405).end()
    if (!['/', '/Kismet.html'].includes(req.url.split('?')[0])) return res.writeHead(404).end()
    try {
      const page = build()
      res.writeHead(200, {'Content-Type':'text/html; charset=utf-8','Content-Length':page.length})
      return res.end(req.method === 'GET' ? page : undefined)
    } catch (e) {
      console.error(e.message)
      res.writeHead(500, {'Content-Type':'text/plain; charset=utf-8'})
      res.end('Derleme hatasını terminalde kontrol et.')
    }
  })
  return server
}
module.exports = preview
if (require.main===module) {
  preview().listen(4173, '127.0.0.1', () => {
    console.log('Kısmet · http://127.0.0.1:4173')
    console.log('Değişiklikleri görmek için sayfayı yenile. Durdurmak için Ctrl+C.')
  })
}
