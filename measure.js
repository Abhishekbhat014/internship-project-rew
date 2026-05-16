import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.goto('http://localhost:5173/property/1');
  
  // wait for react to render
  await page.waitForSelector('nav');
  await page.waitForSelector('div.sticky');
  
  const navRect = await page.evaluate(() => {
    const nav = document.querySelector('nav');
    return JSON.parse(JSON.stringify(nav.getBoundingClientRect()));
  });
  
  const tabsRect = await page.evaluate(() => {
    const tabs = document.querySelector('div.sticky.top-\\[80px\\]');
    if (!tabs) return null;
    return JSON.parse(JSON.stringify(tabs.getBoundingClientRect()));
  });

  const mainRect = await page.evaluate(() => {
    const main = document.querySelector('main.flex-grow');
    return JSON.parse(JSON.stringify(main.getBoundingClientRect()));
  });

  const rootRect = await page.evaluate(() => {
    const root = document.querySelector('#root');
    return JSON.parse(JSON.stringify(root.getBoundingClientRect()));
  });

  console.log('Nav:', navRect);
  console.log('Tabs:', tabsRect);
  console.log('Main:', mainRect);
  console.log('Root:', rootRect);
  
  await browser.close();
})();
