import { chromium } from 'playwright';
import { writeFileSync } from 'fs';
import { mkdirSync } from 'fs';

const BASE = 'http://localhost:5173';
const OUT = './audit-screenshots';
mkdirSync(OUT, { recursive: true });

const issues = [];
const passes = [];

function flag(severity, section, message) {
  issues.push({ severity, section, message });
}
function pass(section, message) {
  passes.push({ section, message });
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  // ── Collect console errors ──────────────────────────────
  const consoleErrors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  const jsErrors = [];
  page.on('pageerror', err => jsErrors.push(err.message));

  // ── DESKTOP audit ──────────────────────────────────────
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500); // let animations settle

  // Full page screenshot
  await page.screenshot({ path: `${OUT}/01-full-desktop.png`, fullPage: true });
  pass('General', 'Desktop full-page screenshot captured');

  // ── Section-by-section screenshots ─────────────────────
  const sections = [
    { id: 'hero',    label: '02-hero' },
    { id: 'about',   label: '04-about' },
    { id: 'work',    label: '05-work' },
    { id: 'contact', label: '07-contact' },
  ];

  for (const s of sections) {
    const el = await page.$(`#${s.id}`);
    if (el) {
      await el.screenshot({ path: `${OUT}/${s.label}.png` });
      pass(s.id, `Section #${s.id} exists and is visible`);
    } else {
      flag('HIGH', s.id, `Section #${s.id} NOT FOUND in DOM`);
    }
  }

  // ── Navbar scroll behaviour ─────────────────────────────
  const navBefore = await page.$eval('nav', el => window.getComputedStyle(el).background);
  await page.evaluate(() => window.scrollTo(0, 200));
  await page.waitForTimeout(400);
  const navAfter = await page.$eval('nav', el => window.getComputedStyle(el).background);
  if (navBefore !== navAfter) {
    pass('Navbar', 'Navbar changes background on scroll ✓');
  } else {
    flag('LOW', 'Navbar', 'Navbar background does not change on scroll');
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);

  // ── Hero checks ─────────────────────────────────────────
  const heroH1 = await page.$('h1');
  if (heroH1) {
    const text = await heroH1.textContent();
    const box = await heroH1.boundingBox();
    if (box && box.width > 0 && box.height > 0) {
      pass('Hero', `H1 visible: "${text?.trim().slice(0, 40)}"`);
    } else {
      flag('HIGH', 'Hero', 'H1 has zero dimensions — may be hidden/clipped');
    }
  } else {
    flag('HIGH', 'Hero', 'No H1 found on page');
  }

  // Check hero image loaded
  const heroImg = await page.$('#hero img');
  if (heroImg) {
    const naturalW = await heroImg.evaluate(el => el.naturalWidth);
    if (naturalW > 0) {
      pass('Hero', 'hero-visual.jpeg loaded successfully');
    } else {
      flag('MEDIUM', 'Hero', 'hero-visual.jpeg failed to load — CSS fallback is showing');
    }
  } else {
    flag('LOW', 'Hero', 'No <img> found in hero — using pure CSS fallback');
  }

  // Check CTAs exist and have size
  const ctaLinks = await page.$$('a[href="#work"], a[href="#contact"]');
  if (ctaLinks.length >= 1) {
    pass('Hero', `Found ${ctaLinks.length} CTA link(s)`);
  } else {
    flag('MEDIUM', 'Hero', 'CTA links missing in hero');
  }

  // ── Clients marquee ─────────────────────────────────────
  await page.evaluate(() => window.scrollTo(0, 900));
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${OUT}/03-clients.png` });
  const marqueeText = await page.$eval('body', () => {
    const els = [...document.querySelectorAll('div')];
    return els.find(el => el.textContent.includes('Notion') && el.textContent.includes('Vercel')) ? 'found' : 'missing';
  });
  if (marqueeText === 'found') {
    pass('Clients', 'Clients marquee text visible (Notion, Vercel etc.)');
  } else {
    flag('MEDIUM', 'Clients', 'Clients marquee text not found in DOM');
  }

  // ── Work section ─────────────────────────────────────────
  await page.evaluate(() => window.scrollTo(0, 2800));
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${OUT}/05-work.png` });

  const projectNames = ['Ocamba', 'NiftyNafty', 'Polars', 'Mindnest', 'Bottlehaus'];
  for (const name of projectNames) {
    const el = await page.getByText(name).first();
    if (el) {
      const box = await el.boundingBox();
      if (box && box.height > 0) {
        pass('Work', `Project "${name}" is visible`);
      } else {
        flag('MEDIUM', 'Work', `Project "${name}" has zero height — hidden?`);
      }
    } else {
      flag('HIGH', 'Work', `Project "${name}" not found in DOM`);
    }
  }

  // Check work project images
  const workImgs = await page.$$('#work img');
  if (workImgs.length > 0) {
    let loadedCount = 0;
    for (const img of workImgs) {
      const nw = await img.evaluate(el => el.naturalWidth);
      if (nw > 0) loadedCount++;
    }
    if (loadedCount > 0) {
      pass('Work', `${loadedCount}/${workImgs.length} project images loaded`);
    } else {
      flag('MEDIUM', 'Work', `0/${workImgs.length} project images loaded — CSS fallbacks showing`);
    }
  } else {
    flag('LOW', 'Work', 'No <img> tags in #work — hover previews use CSS art only');
  }

  // ── Hover interaction test ──────────────────────────────
  await page.evaluate(() => window.scrollTo(0, 2800));
  await page.waitForTimeout(400);
  const firstRow = await page.$('#work .project-row, #work [style*="grid-template"]');
  if (firstRow) {
    await firstRow.hover();
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${OUT}/05b-work-hover.png` });
    pass('Work', 'Hover interaction on project row triggered');
  }

  // ── Testimonial section ──────────────────────────────────
  await page.evaluate(() => window.scrollTo(0, 4000));
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${OUT}/06-testimonial.png` });

  const quoteText = await page.$('blockquote');
  if (quoteText) {
    const txt = await quoteText.textContent();
    const box = await quoteText.boundingBox();
    if (box && box.height > 10) {
      pass('Testimonial', `Blockquote visible: "${txt?.trim().slice(0, 50)}..."`);
    } else {
      flag('HIGH', 'Testimonial', 'Blockquote has zero/tiny height — text still hidden');
    }
  } else {
    flag('HIGH', 'Testimonial', 'No <blockquote> found');
  }

  // ── Process accordion ────────────────────────────────────
  await page.evaluate(() => window.scrollTo(0, 3600));
  await page.waitForTimeout(500);
  const discoverEl = await page.getByText('Discover').first();
  if (discoverEl) {
    const box = await discoverEl.boundingBox();
    if (box && box.height > 0) {
      pass('Process', 'Process accordion items visible');
      await discoverEl.click();
      await page.waitForTimeout(500);
      await page.screenshot({ path: `${OUT}/06b-process-open.png` });
      pass('Process', 'Accordion expand interaction triggered');
    } else {
      flag('MEDIUM', 'Process', 'Process text has zero height');
    }
  }

  // ── Contact section ──────────────────────────────────────
  await page.evaluate(() => window.scrollTo(0, 99999));
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${OUT}/07-contact-footer.png` });

  const emailLink = await page.$('a[href^="mailto:"]');
  if (emailLink) {
    const txt = await emailLink.textContent();
    pass('Contact', `Email CTA found: ${txt?.trim()}`);
  } else {
    flag('MEDIUM', 'Contact', 'No mailto: link found in Contact');
  }

  const formaLogo = await page.getByText('FORMA').first();
  if (formaLogo) {
    pass('Footer', 'FORMA logo text visible in footer');
  }

  // ── MOBILE audit ────────────────────────────────────────
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${OUT}/08-mobile-hero.png` });

  // Check horizontal overflow on mobile via documentElement (body can be inflated by marquee internals)
  const horizOverflowInfo = await page.evaluate(() => {
    const htmlW = document.documentElement.scrollWidth;
    const bodyW = document.body.scrollWidth;
    const vw = window.innerWidth;
    return { htmlW, bodyW, vw, canScroll: htmlW > vw };
  });
  if (horizOverflowInfo.canScroll) {
    flag('HIGH', 'Mobile', `Horizontal overflow — html scrollWidth (${horizOverflowInfo.htmlW}) > viewport (${horizOverflowInfo.vw})`);
  } else {
    pass('Mobile', `No horizontal overflow — html scrollWidth (${horizOverflowInfo.htmlW}) === viewport (${horizOverflowInfo.vw})`);
  }

  // Check hero text not clipped on mobile
  const mobileH1 = await page.$('h1');
  if (mobileH1) {
    const box = await mobileH1.boundingBox();
    if (box && box.width > 0) {
      pass('Mobile', `Hero H1 visible on mobile (${Math.round(box.width)}×${Math.round(box.height)})`);
    } else {
      flag('HIGH', 'Mobile', 'Hero H1 not visible on mobile');
    }
  }

  await page.evaluate(() => window.scrollTo(0, 99999));
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${OUT}/09-mobile-bottom.png` });

  // ── Typography & font checks ─────────────────────────────
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  const syne = await page.evaluate(() => {
    const h1 = document.querySelector('h1');
    return h1 ? window.getComputedStyle(h1).fontFamily : null;
  });
  if (syne && syne.includes('Syne')) {
    pass('Typography', `Syne font loading on H1: "${syne.slice(0, 40)}"`);
  } else {
    flag('HIGH', 'Typography', `Syne font NOT loading — H1 family: "${syne}" — check Google Fonts`);
  }

  // ── Console errors ───────────────────────────────────────
  if (consoleErrors.length === 0) {
    pass('Console', 'Zero console errors');
  } else {
    consoleErrors.forEach(e => flag('HIGH', 'Console', e.slice(0, 120)));
  }

  if (jsErrors.length === 0) {
    pass('Console', 'Zero JS runtime errors');
  } else {
    jsErrors.forEach(e => flag('HIGH', 'JS Error', e.slice(0, 120)));
  }

  await browser.close();

  // ── Print report ─────────────────────────────────────────
  console.log('\n' + '═'.repeat(60));
  console.log('  FORMA — UI/UX AUDIT REPORT');
  console.log('═'.repeat(60));

  console.log(`\n✅ PASSES (${passes.length})`);
  passes.forEach(p => console.log(`  ✓ [${p.section}] ${p.message}`));

  console.log(`\n❌ ISSUES (${issues.length})`);
  const HIGH   = issues.filter(i => i.severity === 'HIGH');
  const MEDIUM = issues.filter(i => i.severity === 'MEDIUM');
  const LOW    = issues.filter(i => i.severity === 'LOW');

  if (HIGH.length)   { console.log('\n  🔴 HIGH'); HIGH.forEach(i =>   console.log(`    [${i.section}] ${i.message}`)); }
  if (MEDIUM.length) { console.log('\n  🟡 MEDIUM'); MEDIUM.forEach(i => console.log(`    [${i.section}] ${i.message}`)); }
  if (LOW.length)    { console.log('\n  🔵 LOW'); LOW.forEach(i =>    console.log(`    [${i.section}] ${i.message}`)); }

  console.log('\n📸 Screenshots saved to ./audit-screenshots/');
  console.log('═'.repeat(60) + '\n');

  writeFileSync('./audit-report.json', JSON.stringify({ passes, issues }, null, 2));
})();
