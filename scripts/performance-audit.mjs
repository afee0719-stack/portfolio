import { gzipSync } from 'node:zlib'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { basename, extname, join, relative } from 'node:path'

const root = process.cwd()
const distDir = join(root, 'dist')
const sourceFiles = [
  join(root, 'src', 'App.tsx'),
  join(root, 'src', 'HeroEarth.tsx'),
  join(root, 'src', 'index.css'),
  join(root, 'src', 'WukongVisionCase.tsx'),
  join(root, 'src', 'wukong-vision.css'),
  join(root, 'src', 'home-refinement.css'),
  join(root, 'public', 'digital-twin', 'index.html'),
]

function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = join(directory, entry.name)
    return entry.isDirectory() ? walk(fullPath) : [fullPath]
  })
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`
}

const distFiles = walk(distDir)
const javascriptFiles = distFiles.filter((file) => extname(file) === '.js')
const entryScripts = javascriptFiles.filter((file) => basename(file).startsWith('index-'))
const lazyScripts = javascriptFiles.filter((file) => !entryScripts.includes(file))
const entryStyles = distFiles.filter((file) => extname(file) === '.css')
const mediaFiles = distFiles
  .filter((file) => ['.avif', '.jpg', '.jpeg', '.png', '.webp', '.mp4'].includes(extname(file).toLowerCase()))
  .sort((a, b) => statSync(b).size - statSync(a).size)

const scriptGzip = entryScripts.reduce((total, file) => total + gzipSync(readFileSync(file)).length, 0)
const lazyScriptGzip = lazyScripts.reduce((total, file) => total + gzipSync(readFileSync(file)).length, 0)
const totalScriptGzip = scriptGzip + lazyScriptGzip
const styleGzip = entryStyles.reduce((total, file) => total + gzipSync(readFileSync(file)).length, 0)
const source = sourceFiles.map((file) => readFileSync(file, 'utf8')).join('\n')
const metrics = {
  gsapReferences: (source.match(/\bgsap\b/gi) || []).length,
  threeReferences: (source.match(/(?:from\s+['"]three['"]|import\(['"]three['"]\))/g) || []).length,
  webglContexts: (source.match(/getContext\(['"]webgl2?['"]\)/g) || []).length,
  canvas2dContexts: (source.match(/getContext\(['"]2d['"]\)/g) || []).length,
  scrollListeners: (source.match(/addEventListener\(['"]scroll['"]/g) || []).length,
  remoteVideos: (source.match(/https?:\/\/[^'"\s]+\.mp4/g) || []).length,
}

console.log('Performance audit')
console.log(`- Entry JavaScript gzip: ${formatBytes(scriptGzip)}`)
console.log(`- Lazy JavaScript gzip: ${formatBytes(lazyScriptGzip)}`)
console.log(`- Total JavaScript gzip: ${formatBytes(totalScriptGzip)}`)
console.log(`- CSS gzip: ${formatBytes(styleGzip)}`)
console.log(`- GSAP references: ${metrics.gsapReferences}`)
console.log(`- Three.js progressive enhancements: ${metrics.threeReferences}`)
console.log(`- WebGL contexts: ${metrics.webglContexts}`)
console.log(`- 2D canvas contexts: ${metrics.canvas2dContexts}`)
console.log(`- Scroll listeners: ${metrics.scrollListeners}`)
console.log(`- Remote video sources: ${metrics.remoteVideos}`)
console.log('- Largest generated media:')
mediaFiles.slice(0, 8).forEach((file) => {
  console.log(`  ${formatBytes(statSync(file).size).padStart(9)}  ${relative(distDir, file)}`)
})

const failures = []
if (scriptGzip > 180 * 1024) failures.push(`JavaScript gzip exceeds 180 KB (${formatBytes(scriptGzip)})`)
if (lazyScriptGzip > 220 * 1024) failures.push(`Lazy JavaScript gzip exceeds 220 KB (${formatBytes(lazyScriptGzip)})`)
if (totalScriptGzip > 360 * 1024) failures.push(`Total JavaScript gzip exceeds 360 KB (${formatBytes(totalScriptGzip)})`)
if (styleGzip > 55 * 1024) failures.push(`CSS gzip exceeds 55 KB (${formatBytes(styleGzip)})`)
if (metrics.gsapReferences > 0) failures.push('GSAP was introduced; audit timeline ownership and cleanup')
if (metrics.webglContexts > 0) failures.push('Direct WebGL context creation was introduced outside the managed Three.js enhancement')

if (failures.length) {
  console.error('\nBudget failures:')
  failures.forEach((failure) => console.error(`- ${failure}`))
  process.exitCode = 1
} else {
  console.log('\nCore performance budgets passed.')
}
