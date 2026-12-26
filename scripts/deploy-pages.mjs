/**
 * 将 dist/ 发布到 gh-pages 分支，用于 GitHub Pages 托管。
 * 用法：GH_TOKEN=<可选令牌> npm run deploy
 */
import { execFileSync } from 'node:child_process'
import { cpSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

const root = process.cwd()
const dist = resolve(root, 'dist')
const git = (args, cwd = root) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim()

let origin = git(['remote', 'get-url', 'origin'])
const token = process.env.GH_TOKEN
if (token && origin.startsWith('https://')) {
  origin = origin.replace('https://', `https://${token}@`)
}
const proxy = process.env.HTTPS_PROXY || process.env.https_proxy
const proxyArgs = proxy ? ['-c', `http.proxy=${proxy}`, '-c', `https.proxy=${proxy}`] : []
const name = git(['config', 'user.name'])
const email = git(['config', 'user.email'])

const dir = mkdtempSync(join(tmpdir(), 'kids-pages-'))
const run = (args) => execFileSync('git', args, { cwd: dir, stdio: 'inherit' })

try {
  run(['init', '-b', 'gh-pages'])
  cpSync(dist, dir, { recursive: true })
  run(['add', '-A'])
  run(['-c', `user.name=${name}`, '-c', `user.email=${email}`, 'commit', '-m', 'deploy: 发布到 GitHub Pages'])
  run([...proxyArgs, 'push', '-f', origin, 'gh-pages'])
  console.log('✅ 已发布到 gh-pages 分支')
} finally {
  rmSync(dir, { recursive: true, force: true })
}
