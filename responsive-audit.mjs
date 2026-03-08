import { chromium } from 'playwright'

const url = 'http://127.0.0.1:5176'
const sizes = [
  { name: 'mobile', width: 375, height: 812 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'smallDesktop', width: 1280, height: 900 },
]

const selectors = ['nav', '#hero', '#about', '#work', '#process', '#contact', 'footer']

const browser = await chromium.launch({ headless: true })

for (const size of sizes) {
  const page = await browser.newPage({ viewport: { width: size.width, height: size.height } })
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.screenshot({ path: `audit-screenshots/${size.name}-responsive.png`, fullPage: true })

  const report = await page.evaluate((selectorsArg) => {
    const normalize = (text) => (text || '').replace(/\s+/g, ' ').trim().slice(0, 90)

    const sections = selectorsArg
      .map((selector) => {
        const el = document.querySelector(selector)
        if (!el) return null
        const rect = el.getBoundingClientRect()
        return {
          selector,
          left: Math.round(rect.left),
          right: Math.round(rect.right),
          width: Math.round(rect.width),
          height: Math.round(rect.height),
        }
      })
      .filter(Boolean)

    const offenders = [...document.querySelectorAll('body *')]
      .map((el) => {
        const rect = el.getBoundingClientRect()
        return {
          tag: el.tagName.toLowerCase(),
          className: typeof el.className === 'string' ? el.className : '',
          src: el.tagName.toLowerCase() === 'img' ? el.getAttribute('src') || '' : '',
          section: el.closest('section, nav, footer')?.id || el.closest('footer')?.tagName?.toLowerCase() || '',
          text: normalize(el.textContent),
          left: Math.round(rect.left),
          right: Math.round(rect.right),
          width: Math.round(rect.width),
          height: Math.round(rect.height),
        }
      })
      .filter((item) => item.right > window.innerWidth + 4 || item.left < -4)
      .filter((item) => item.width > 40 || item.height > 40)
      .slice(0, 12)

    return {
      viewport: window.innerWidth,
      htmlWidth: document.documentElement.scrollWidth,
      bodyWidth: document.body.scrollWidth,
      layout: {
        heroPanelDisplay: getComputedStyle(document.querySelector('.hero-visual-panel'))?.display || 'missing',
        aboutColumns: getComputedStyle(document.querySelector('.about-grid'))?.gridTemplateColumns || 'missing',
        workRowColumns: getComputedStyle(document.querySelector('.work-row'))?.gridTemplateColumns || 'missing',
        processRowColumns: getComputedStyle(document.querySelector('.process-row-head'))?.gridTemplateColumns || 'missing',
        footerDirection: getComputedStyle(document.querySelector('.site-footer'))?.flexDirection || 'missing',
      },
      sections,
      offenders,
    }
  }, selectors)

  console.log(`=== ${size.name.toUpperCase()} ===`)
  console.log(`viewport=${report.viewport} html=${report.htmlWidth} body=${report.bodyWidth}`)
  console.log('layout=' + JSON.stringify(report.layout))
  console.log('sections=' + report.sections.map((item) => `${item.selector}:${item.width}x${item.height}`).join(' | '))
  if (report.offenders.length) {
    console.log('offenders=')
    report.offenders.forEach((item, index) => {
      console.log(
        `${index + 1}. ${item.tag}${item.className ? '.' + item.className : ''} ` +
        `[${item.left}, ${item.right}] w=${item.width} h=${item.height} ` +
        `${item.section ? `section=${item.section} ` : ''}` +
        `${item.src ? `src=${item.src} ` : ''}` +
        `${item.text ? `text="${item.text}"` : ''}`
      )
    })
  } else {
    console.log('offenders=none')
  }
  console.log('')
}

await browser.close()
