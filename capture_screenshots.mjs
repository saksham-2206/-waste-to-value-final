import puppeteer from 'puppeteer';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const screenshotsDir = path.join(__dirname, 'screenshots');

async function captureScreenshots() {
  const browser = await puppeteer.launch({
    headless: true,
    defaultViewport: { width: 1920, height: 1080 },
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const page = await browser.newPage();
  
  console.log('Navigating to app...');
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0', timeout: 30000 });
  await new Promise(r => setTimeout(r, 4000));
  
  // ===== 1: Navbar + Impact Dashboard =====
  console.log('1: Navbar + Impact Dashboard');
  await page.screenshot({ path: path.join(screenshotsDir, '01_navbar_dashboard.png') });
  
  // ===== 2: Market Trends =====
  console.log('2: Market Trends');
  await page.evaluate(() => window.scrollBy(0, 950));
  await new Promise(r => setTimeout(r, 1500));
  await page.screenshot({ path: path.join(screenshotsDir, '02_market_trends.png') });
  
  // ===== 3: Circular Economy Map =====
  console.log('3: Circular Economy Map');
  await page.evaluate(() => window.scrollBy(0, 950));
  await new Promise(r => setTimeout(r, 1500));
  await page.screenshot({ path: path.join(screenshotsDir, '03_circular_economy_map.png') });
  
  // ===== 4: Waste Assistant Input =====
  console.log('4: Waste Assistant Input');
  await page.evaluate(() => window.scrollBy(0, 950));
  await new Promise(r => setTimeout(r, 1500));
  await page.screenshot({ path: path.join(screenshotsDir, '04_waste_assistant_input.png') });

  // ===== 5: Type query and screenshot =====
  console.log('5: Typing query');
  await page.evaluate(() => {
    const section = document.getElementById('analyze');
    if (section) section.scrollIntoView({ behavior: 'instant', block: 'center' });
  });
  await new Promise(r => setTimeout(r, 1000));
  
  // Use the actual input[type=text] and trigger React onChange
  const inputEl = await page.$('input[type="text"]');
  if (inputEl) {
    await inputEl.click();
    await inputEl.focus();
    // Use keyboard to type so React picks up the change
    await page.keyboard.type('plastic bottles', { delay: 30 });
    await new Promise(r => setTimeout(r, 500));
    await page.screenshot({ path: path.join(screenshotsDir, '05_typing_query.png') });
    
    // ===== 6-8: Submit the form and capture results =====
    console.log('6: Submitting form...');
    // Press Enter to submit the form
    await page.keyboard.press('Enter');
    
    // Wait for loading animation then results
    await new Promise(r => setTimeout(r, 2000));
    
    // Scroll to results section
    await page.evaluate(() => {
      const el = document.getElementById('results-section');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    });
    await new Promise(r => setTimeout(r, 3000));
    
    console.log('6: Analysis Results Top');
    await page.screenshot({ path: path.join(screenshotsDir, '06_analysis_results_top.png') });
    
    // Scroll down for more results
    await page.evaluate(() => window.scrollBy(0, 800));
    await new Promise(r => setTimeout(r, 1500));
    console.log('7: Analysis Results More');
    await page.screenshot({ path: path.join(screenshotsDir, '07_analysis_results_more.png') });
    
    // Scroll more
    await page.evaluate(() => window.scrollBy(0, 800));
    await new Promise(r => setTimeout(r, 1500));
    console.log('8: Analysis Results Bottom');
    await page.screenshot({ path: path.join(screenshotsDir, '08_analysis_results_bottom.png') });
    
    // ===== 9: Click "View Details" to open Blueprint Modal =====
    console.log('9: Blueprint Detail Modal');
    const clickedBtn = await page.evaluate(() => {
      const btns = document.querySelectorAll('button');
      for (const btn of btns) {
        const t = btn.textContent.trim().toLowerCase();
        if (t.includes('view') && (t.includes('detail') || t.includes('blueprint'))) {
          btn.click();
          return t;
        }
      }
      // fallback: click any "explore" or "view" button
      for (const btn of btns) {
        const t = btn.textContent.trim().toLowerCase();
        if (t.includes('explore') || t.includes('view')) {
          btn.click();
          return t;
        }
      }
      return null;
    });
    console.log('  Clicked:', clickedBtn);
    await new Promise(r => setTimeout(r, 2000));
    await page.screenshot({ path: path.join(screenshotsDir, '09_blueprint_detail.png') });
    
    // Close modal
    await page.keyboard.press('Escape');
    await new Promise(r => setTimeout(r, 500));
  } else {
    console.log('ERROR: Could not find input element!');
  }
  
  // ===== 10: Sustainability Mentor =====
  console.log('10: Sustainability Mentor');
  const mentorResult = await page.evaluate(() => {
    const els = document.querySelectorAll('*');
    for (const el of els) {
      const text = (el.textContent || '').trim();
      const rect = el.getBoundingClientRect();
      if (text === 'ECO-AI' || (text.includes('ECO-AI') && rect.width < 120 && rect.height < 120 && rect.x > 1200)) {
        el.click();
        return 'clicked ECO-AI button';
      }
    }
    // Try bottom-right floating button
    const btns = document.querySelectorAll('button, div[role="button"]');
    for (const btn of btns) {
      const rect = btn.getBoundingClientRect();
      if (rect.x > 1350 && rect.y > 750 && rect.width < 100) {
        btn.click();
        return 'clicked floating button at ' + rect.x + ',' + rect.y;
      }
    }
    return 'not found';
  });
  console.log('  Mentor:', mentorResult);
  await new Promise(r => setTimeout(r, 1500));
  await page.screenshot({ path: path.join(screenshotsDir, '10_sustainability_mentor.png') });
  
  // ===== 11: Full page overview =====
  console.log('11: Full page overview');
  await page.keyboard.press('Escape');
  await new Promise(r => setTimeout(r, 500));
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 1500));
  await page.screenshot({ path: path.join(screenshotsDir, '11_full_page.png'), fullPage: true });
  
  await browser.close();
  console.log('\n✅ All screenshots saved to:', screenshotsDir);
}

captureScreenshots().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
