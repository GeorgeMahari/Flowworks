// Uses the built site as a visitor would, then runs axe. Usage: npm run qa:flow
import AxeBuilder from '@axe-core/playwright'
import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright'
import { serve } from './serve.mjs'

await mkdir('qa', { recursive: true })
const site = await serve()
const browser = await chromium.launch({ channel: 'chrome' })
let failed = 0
const check = (name, ok, detail = '') => { if (!ok) failed++; console.log(ok ? 'ok  ' : 'FAIL', name, ok ? '' : detail) }

async function open(label, options) {
  const context = await browser.newContext(options)
  const page = await context.newPage()
  page.on('pageerror', (e) => check(`${label}: no page errors`, false, e.message))
  page.on('console', (m) => { if (m.type() === 'error') check(`${label}: no console errors`, false, m.text().slice(0, 300)) })
  await page.goto(site.url, { waitUntil: 'networkidle' })
  return page
}
const goToDemo = async (page) => {
  await page.locator('#demo').scrollIntoViewIfNeeded()
  await page.getByRole('button', { name: 'Price question' }).waitFor()
}

async function simulator(label, options) {
  const page = await open(label, options)
  await goToDemo(page)
  await page.getByRole('button', { name: 'Run the workflow' }).click()
  check(`${label}: empty form shows an error and focuses the name`, await page.evaluate(() => document.activeElement?.id === 'sim-name' && document.querySelectorAll('[aria-invalid=true]').length === 2))
  await page.getByRole('button', { name: 'Price question' }).click()
  const start = Date.now()
  await page.getByRole('button', { name: 'Run the workflow' }).click()
  await page.waitForTimeout(3000)
  await page.screenshot({ path: `qa/sim-${label}-classify.png` })
  await page.locator('[data-step=email][data-state=active]').waitFor()
  await page.waitForTimeout(2300)
  await page.screenshot({ path: `qa/sim-${label}-email.png` })
  await page.getByText('4.2 s').first().waitFor({ timeout: 15000 })
  const seconds = (Date.now() - start) / 1000
  check(`${label}: the run takes about 12 seconds`, seconds > 11 && seconds < 14.5, `${seconds} s`)
  check(`${label}: both totals are shown`, /4\.2 s[\s\S]*12 min/.test(await page.getByTestId('summary').innerText()))
  await page.waitForTimeout(700)
  await page.screenshot({ path: `qa/sim-${label}-done.png` })
  await page.locator('[data-step=crm]').click()
  check(`${label}: a finished node shows its result again`, await page.getByRole('cell', { name: /Laura Bennett/ }).isVisible())
  // Unclear message, then skip.
  await page.getByRole('button', { name: 'Unclear message' }).click()
  await page.getByRole('button', { name: 'Run again' }).click()
  await page.getByRole('button', { name: 'Skip to result' }).click()
  await page.locator('[data-step=classify]').click()
  check(`${label}: an unclear message goes to a person`, await page.getByText('Low confidence, sent to a person for review', { exact: true }).isVisible())
  await page.waitForTimeout(500)
  await page.screenshot({ path: `qa/sim-${label}-review.png` })
  const { violations } = await new AxeBuilder({ page }).analyze()
  check(`${label}: axe finds nothing`, !violations.length, JSON.stringify(violations.map((v) => [v.id, v.nodes.slice(0, 3).map((n) => n.html.slice(0, 120))])))
  await page.context().close()
}

async function rest() {
  const page = await open('page', { viewport: { width: 1280, height: 800 }, permissions: ['clipboard-read', 'clipboard-write'] })
  await page.keyboard.press('Tab')
  check('page: the skip link comes first', await page.evaluate(() => document.activeElement?.textContent === 'Skip to content'))
  await page.getByRole('tab', { name: 'Booking reminders' }).focus()
  await page.keyboard.press('ArrowRight')
  check('page: arrow keys move between tabs', await page.getByRole('tab', { name: 'Lead routing' }).evaluate((el) => el === document.activeElement && el.ariaSelected === 'true'))
  const money = page.getByTestId('money')
  check('page: default saving', await money.innerText() === '$6,912')
  const field = page.getByRole('spinbutton', { name: /Times per week/ })
  await field.fill('9999')
  await field.press('Enter')
  check('page: typed values are limited', await field.inputValue() === '500' && await money.innerText() === '$57,600', await money.innerText())
  await page.getByRole('button', { name: 'Copy the estimate' }).click()
  check('page: the estimate is copied', (await page.evaluate(() => navigator.clipboard.readText())).includes('500 times a week') && await page.getByText('Estimate copied').isVisible())
  await page.getByText('Who owns the workflow?').click()
  check('page: questions open', await page.getByText('Another specialist could take it over').isVisible())
  await page.context().close()
}

async function reduced() {
  const page = await open('reduced motion', { viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' })
  await goToDemo(page)
  await page.getByRole('button', { name: 'Complaint' }).click()
  await page.getByRole('button', { name: 'Run the workflow' }).click()
  await page.locator('[data-step=email][data-state=active]').waitFor()
  check('reduced motion: the reply is not typed out', await page.getByText(/Sorry about the trouble/).isVisible() && !await page.locator('p[aria-hidden=true].whitespace-pre-line').count())
  await page.getByText('4.2 s').first().waitFor({ timeout: 8000 })
  check('reduced motion: the run finishes', true)
  await page.context().close()
}

const jobs = [simulator('desktop', { viewport: { width: 1280, height: 800 } }), simulator('phone', { viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true }), rest(), reduced()]
for (const { status, reason } of await Promise.allSettled(jobs)) if (status === 'rejected') check('run', false, String(reason).slice(0, 600))
await browser.close()
await site.close()
console.log(failed ? `${failed} failed` : 'All passed')
process.exit(failed ? 1 : 0)
