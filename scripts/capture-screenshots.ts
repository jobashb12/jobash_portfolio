/**
 * Captures the public homepages used as project screenshots.
 *
 *   npm run capture:screenshots                  all pages
 *   npm run capture:screenshots -- synkli-home   selected pages
 *
 * Uses your installed Google Chrome (set CHROME_PATH to use another Chromium build).
 * Only public pages belong in this list: never private portals.
 * Review every image before committing it.
 */
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { chromium, type Page } from 'playwright-core'

const targets = [
  { name: 'dealwheels-home', url: 'https://dealwheels-client.vercel.app/' },
  { name: 'dealwheels-cars', url: 'https://dealwheels-client.vercel.app/cars' },
  { name: 'taxberry-home', url: 'https://taxberry.co.uk/' },
  { name: 'synkli-home', url: 'https://synkli.com.au/' },
]

// 1440x900 layout, saved at 1600x1000.
const viewport = { width: 1440, height: 900 }
const deviceScaleFactor = 1600 / viewport.width
// npm scripts run from the project root.
const outputDir = path.resolve('public/projects')

const cookieSelectors = [
  '[id*="cookie" i]',
  '[class*="cookie" i]',
  '[id*="consent" i]',
  '[class*="consent" i]',
  '#onetrust-banner-sdk',
  '.cky-consent-container',
  '#CybotCookiebotDialog',
]

async function settle(page: Page) {
  // Some sites keep connections open, so a quiet network is awaited but not required.
  await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {})

  // Scroll through the page to trigger lazy images and reveal animations.
  for (let step = 1; step <= 6; step++) {
    await page.mouse.wheel(0, viewport.height)
    await page.waitForTimeout(300)
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))

  await page.addStyleTag({
    content: `${cookieSelectors.join(',')} { display: none !important; }`,
  })
  // Banners without a telling id or class: hide pinned elements that mention cookies.
  await page.evaluate(() => {
    for (const element of document.querySelectorAll<HTMLElement>('body *')) {
      const { position } = getComputedStyle(element)
      if ((position === 'fixed' || position === 'sticky') && /cookie/i.test(element.innerText)) {
        element.style.setProperty('display', 'none', 'important')
      }
    }
  })
  await page.evaluate(() => document.fonts.ready.then(() => undefined))
  await page.waitForTimeout(4000)
}

async function main() {
  const wanted = process.argv.slice(2)
  const selected = wanted.length ? targets.filter((t) => wanted.includes(t.name)) : targets

  await mkdir(outputDir, { recursive: true })
  const browser = await chromium.launch(
    process.env.CHROME_PATH
      ? { executablePath: process.env.CHROME_PATH }
      : { channel: 'chrome' },
  )

  for (const { name, url } of selected) {
    const context = await browser.newContext({ viewport, deviceScaleFactor })
    const page = await context.newPage()
    try {
      const response = await page.goto(url, { waitUntil: 'load', timeout: 60_000 })
      if (!response?.ok()) throw new Error(`HTTP ${response?.status()}`)
      await settle(page)
      await page.screenshot({ path: path.join(outputDir, `${name}.png`) })
      console.log(`saved ${name}.png`)
    } catch (error) {
      console.error(`TODO: could not capture ${name}.png from ${url}:`, error)
      process.exitCode = 1
    } finally {
      await context.close()
    }
  }

  await browser.close()
}

main()
