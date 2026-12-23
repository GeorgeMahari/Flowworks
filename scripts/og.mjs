// Draws the social sharing image (public/og.jpg) from the built page's own hero. Run after a build.
import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright'
import sharp from 'sharp'
import { serve } from './serve.mjs'

await mkdir('public', { recursive: true })
const site = await serve()
const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' })
await page.goto(site.url, { waitUntil: 'networkidle' })
await page.addStyleTag({ content: 'header nav, header .btn, main > section:first-child .btn ~ .link, main > section:first-child .btn, main > section:first-child p:last-child { display: none !important } main > section:first-child .wrap { min-height: 566px !important }' })
await page.evaluate(() => document.fonts.ready)
await sharp(await page.screenshot()).jpeg({ quality: 88 }).toFile('public/og.jpg')
await browser.close()
site.close()
