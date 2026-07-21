import puppeteer from 'puppeteer-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';
import fs from 'fs/promises';
import fsSync from 'fs';
import https from 'https';

puppeteer.use(StealthPlugin());

// Read current products
import { initialProducts } from './src/data/products.js';

const newPhonesToFetch = [
  // iPhone 17 series
  { name: 'iPhone 17 Pro Max', category: 'iPhone', price: '₹1,69,900', img: '' },
  { name: 'iPhone 17 Pro', category: 'iPhone', price: '₹1,44,900', img: '' },
  { name: 'iPhone 17 Plus', category: 'iPhone', price: '₹99,900', img: '' },
  { name: 'iPhone 17', category: 'iPhone', price: '₹89,900', img: '' },
  // iPhone 16 series
  { name: 'iPhone 16 Pro Max', category: 'iPhone', price: '₹1,59,900', img: '' },
  { name: 'iPhone 16 Pro', category: 'iPhone', price: '₹1,34,900', img: '' },
  { name: 'iPhone 16 Plus', category: 'iPhone', price: '₹89,900', img: '' },
  { name: 'iPhone 16', category: 'iPhone', price: '₹79,900', img: '' },
  // Samsung S26 series
  { name: 'Samsung Galaxy S26 Ultra 5G', category: 'Samsung', price: '₹1,39,999', img: '' },
  { name: 'Samsung Galaxy S26+ 5G', category: 'Samsung', price: '₹1,09,999', img: '' },
  { name: 'Samsung Galaxy S26 5G', category: 'Samsung', price: '₹89,999', img: '' },
];

function downloadImage(url, dest) {
  return new Promise((resolve) => {
    const file = fsSync.createWriteStream(dest);
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (response) => {
      if (response.statusCode === 200) {
        response.pipe(file);
        file.on('finish', () => { file.close(); resolve(true); });
      } else {
        file.close();
        fsSync.unlink(dest, () => {});
        resolve(false);
      }
    }).on('error', () => {
      fsSync.unlink(dest, () => {});
      resolve(false);
    });
  });
}

async function run() {
  console.log("Starting selective fetch...");
  
  const browser = await puppeteer.launch({ 
    headless: 'new',
    executablePath: 'C:\\\\Users\\\\KJESH\\\\Desktop\\\\website for business narasapur geethams shop\\\\chrome\\\\win64-151.0.7922.34\\\\chrome-win64\\\\chrome.exe'
  });
  const page = await browser.newPage();
  const publicFolder = './public/scraped_phones';

  // 1. Re-fetch iPhone 15 series for more "real" images
  for (let p of initialProducts) {
    if (['iPhone 15 Pro Max', 'iPhone 15 Pro', 'iPhone 15'].includes(p.name)) {
      console.log(`Re-fetching real image for ${p.name}...`);
      const query = encodeURIComponent(`${p.name} hands on real life photo`);
      
      try {
        await page.goto(`https://duckduckgo.com/?q=${query}&iar=images&iax=images&ia=images`, { waitUntil: 'domcontentloaded', timeout: 30000 });
        await page.waitForSelector('img', { timeout: 10000 });
        await new Promise(r => setTimeout(r, 1000));
        
        let imgUrl = await page.evaluate(() => {
          const imgs = Array.from(document.querySelectorAll('img'));
          const valid = imgs.find(img => img.src && img.src.includes('external-content.duckduckgo.com/iu/?u='));
          return valid ? valid.src : null;
        });
        
        if (imgUrl && imgUrl.startsWith('//')) imgUrl = 'https:' + imgUrl;

        if (imgUrl) {
          const safeName = p.name.replace(/[^a-z0-9]/gi, '_').toLowerCase() + '_real';
          const fileName = `${safeName}.jpg`;
          const dest = `${publicFolder}/${fileName}`;
          
          if (await downloadImage(imgUrl, dest)) {
            p.img = `/scraped_phones/${fileName}`;
          }
        }
      } catch (e) {
        console.log(`Failed to refetch ${p.name}`);
      }
    }
  }

  // 2. Fetch new phones
  for (let p of newPhonesToFetch) {
    console.log(`Fetching image for ${p.name}...`);
    const query = encodeURIComponent(`${p.name} official render leak`);
    
    try {
      await page.goto(`https://duckduckgo.com/?q=${query}&iar=images&iax=images&ia=images`, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForSelector('img', { timeout: 10000 });
      await new Promise(r => setTimeout(r, 1000));
      
      let imgUrl = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll('img'));
        const valid = imgs.find(img => img.src && img.src.includes('external-content.duckduckgo.com/iu/?u='));
        return valid ? valid.src : null;
      });
      
      if (imgUrl && imgUrl.startsWith('//')) imgUrl = 'https:' + imgUrl;

      if (imgUrl) {
        const safeName = p.name.replace(/[^a-z0-9]/gi, '_').toLowerCase();
        const fileName = `${safeName}.jpg`;
        const dest = `${publicFolder}/${fileName}`;
        
        if (await downloadImage(imgUrl, dest)) {
          p.img = `/scraped_phones/${fileName}`;
        }
      }
    } catch (e) {
      console.log(`Failed to fetch ${p.name}`);
    }
  }

  await browser.close();

  // Combine and update IDs
  // insert iPhone 17 & 16 at the top of the list
  const iphones = newPhonesToFetch.filter(p => p.category === 'iPhone');
  const samsungs = newPhonesToFetch.filter(p => p.category === 'Samsung');
  
  // Find where Samsung starts in initialProducts
  const samsungStartIndex = initialProducts.findIndex(p => p.category === 'Samsung');
  
  // Create final array
  let finalProducts = [...iphones, ...initialProducts.slice(0, samsungStartIndex), ...samsungs, ...initialProducts.slice(samsungStartIndex)];
  
  // Re-assign IDs
  finalProducts = finalProducts.map((p, index) => {
    return { ...p, id: index + 1 };
  });

  const content = `export const initialProducts = ${JSON.stringify(finalProducts, null, 2)};\n`;
  await fs.writeFile('./src/data/products.js', content, 'utf8');
  console.log('Successfully added new models and re-fetched iPhone 15 real photos!');
}

run();
