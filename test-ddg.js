import puppeteer from 'puppeteer-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';

puppeteer.use(StealthPlugin());

async function run() {
  const browser = await puppeteer.launch({ 
    headless: 'new',
    executablePath: 'C:\\\\Users\\\\KJESH\\\\Desktop\\\\website for business narasapur geethams shop\\\\chrome\\\\win64-151.0.7922.34\\\\chrome-win64\\\\chrome.exe'
  });
  const page = await browser.newPage();
  
  await page.goto(`https://duckduckgo.com/?q=iphone+15+pro+max+smartphone+official+render+white+background&iar=images&iax=images&ia=images`, { waitUntil: 'networkidle2' });
  
  await new Promise(r => setTimeout(r, 5000));
  
  const imgs = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('img')).map(img => ({ class: img.className, src: img.src }));
  });
  
  console.log(imgs.filter(i => i.src && i.src.includes('http')));
  
  await browser.close();
}

run();
