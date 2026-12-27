const assert = require('node:assert/strict')
const { mkdirSync, writeFileSync } = require('node:fs')
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright')

const base = process.env.HERO_TEST_URL || 'http://127.0.0.1:4173/'
const output = 'audit/2026-09-14-home-hero'
mkdirSync(output, { recursive: true })

async function inspect(page) {
  return page.evaluate(() => {
    const video = document.querySelector('.hero-earth-video')
    const poster = document.querySelector('.hero-earth-poster')
    const title = document.querySelector('.afee-display-title')
    const artwork = document.querySelector('.afee-title-artwork')
    const box = title.getBoundingClientRect()
    const image = artwork.getBoundingClientRect()
    return {
      width: innerWidth,
      overflow: document.documentElement.scrollWidth > innerWidth,
      title: title.getAttribute('aria-label'),
      titleReady: title.classList.contains('has-artwork'),
      titleBounds: box.toJSON(),
      glyphsInsideTitle: image.left + image.width * 251 / 1536 >= box.left &&
        image.left + image.width * 1210 / 1536 <= box.right &&
        image.top + image.height * 248 / 1024 >= box.top &&
        image.top + image.height * 722 / 1024 <= box.bottom,
      source: video.currentSrc,
      playing: !video.paused && video.currentTime > 0,
      videoOpacity: Number(getComputedStyle(video).opacity),
      posterVisible: poster.complete && poster.naturalWidth > 0 && Number(getComputedStyle(poster).opacity) > 0,
      inline: video.playsInline,
      muted: video.muted,
    }
  })
}

async function main() {
  const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_BIN || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' })
  const results = []
  try {
    for (const [width, height] of [[1440, 900], [1024, 768], [768, 1024], [481, 820], [390, 844], [320, 740]]) {
      const context = await browser.newContext({ viewport: { width, height }, isMobile: width < 500, hasTouch: width < 500, deviceScaleFactor: 1 })
      const page = await context.newPage()
      const errors = []
      page.on('pageerror', error => errors.push(error.message))
      await page.goto(`${base}#hero`)
      await page.waitForFunction(() => document.querySelector('.hero-earth-video').currentTime > .3)
      await page.waitForSelector('.afee-display-title.has-artwork')
      await page.waitForTimeout(1200)
      const state = await inspect(page)
      assert.equal(state.overflow, false, `${width}px document overflow`)
      assert.equal(state.glyphsInsideTitle, true, `${width}px title clipped`)
      assert.equal(state.title, '多端多场景体验设计')
      assert.ok(state.playing && state.inline && state.muted && state.posterVisible)
      assert.equal(errors.length, 0, errors.join('\n'))
      assert.ok(state.source.includes(width <= 760 ? 'earth-mobile' : 'earth-desktop'))
      await page.screenshot({ path: `${output}/hero-${width}.png` })
      if (width === 390) {
        const response = await page.request.get(state.source, { headers: { Range: 'bytes=0-1023' } })
        assert.equal(response.status(), 206)
        assert.equal((await response.body()).length, 1024)
        await page.getByRole('link', { name: '查看核心案例', exact: true }).click()
        await page.waitForFunction(() => document.querySelector('video').paused)
        await page.getByRole('link', { name: 'AFEE', exact: true }).first().click()
        await page.waitForFunction(() => !document.querySelector('video').paused)
        await page.getByRole('button', { name: '暂停背景动画', exact: true }).click()
        await page.getByRole('link', { name: '查看核心案例', exact: true }).click()
        await page.waitForTimeout(700)
        assert.equal(await page.locator('video').evaluate(v => v.paused), true)
        await page.getByRole('link', { name: 'AFEE', exact: true }).first().click()
        await page.waitForTimeout(700)
        assert.equal(await page.locator('video').evaluate(v => v.paused), true)
        await page.getByRole('button', { name: '播放背景动画', exact: true }).click()
        await page.waitForFunction(() => !document.querySelector('video').paused)
      }
      results.push({ name: `viewport-${width}`, ...state })
      await context.close()
    }

    for (const scenario of ['autoplay-blocked', 'video-failed', 'reduced-motion', 'save-data', 'title-failed']) {
      const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: scenario === 'reduced-motion' ? 'reduce' : 'no-preference' })
      const page = await context.newPage()
      const requestedVideos = []
      page.on('request', request => { if (request.resourceType() === 'media') requestedVideos.push(request.url()) })
      if (scenario === 'autoplay-blocked') await page.addInitScript(() => {
        const play = HTMLMediaElement.prototype.play
        HTMLMediaElement.prototype.play = function () {
          return window.allowTestPlayback ? play.call(this) : Promise.reject(new DOMException('Autoplay blocked', 'NotAllowedError'))
        }
      })
      if (scenario === 'save-data') await page.addInitScript(() => Object.defineProperty(navigator, 'connection', { value: { saveData: true }, configurable: true }))
      if (scenario === 'video-failed') await page.route('**/*.mp4', route => route.abort())
      if (scenario === 'title-failed') await page.route('**/hero-title-cinematic.webp', route => route.abort())
      await page.goto(`${base}#hero`)
      await page.waitForTimeout(1800)
      const state = await inspect(page)
      assert.ok(state.posterVisible)
      assert.equal(state.overflow, false)
      if (scenario === 'title-failed') {
        assert.equal(state.titleReady, false)
        assert.equal(await page.locator('.afee-title-fallback').evaluate(e => getComputedStyle(e).opacity), '1')
      } else {
        assert.equal(state.playing, false)
        assert.equal(state.videoOpacity, 0)
      }
      if (scenario === 'reduced-motion' || scenario === 'save-data') assert.equal(requestedVideos.length, 0)
      await page.screenshot({ path: `${output}/${scenario}.png` })
      if (scenario === 'autoplay-blocked') {
        await page.evaluate(() => { window.allowTestPlayback = true })
        await page.getByRole('button', { name: '播放背景动画', exact: true }).click()
        await page.waitForFunction(() => document.querySelector('video').currentTime > .2)
      }
      results.push({ name: scenario, ...state })
      await context.close()
    }
    writeFileSync(`${output}/results.json`, JSON.stringify(results, null, 2))
    console.log(`Passed ${results.length} responsive/playback/fallback scenarios.`)
  } finally {
    await browser.close()
  }
}

main().catch(error => { console.error(error); process.exitCode = 1 })
