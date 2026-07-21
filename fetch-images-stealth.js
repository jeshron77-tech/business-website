import puppeteer from 'puppeteer-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';
import fs from 'fs/promises';
import fsSync from 'fs';
import https from 'https';

puppeteer.use(StealthPlugin());

const products = [
  // APPLE
  { id: 1, name: 'iPhone 15 Pro Max', category: 'iPhone', price: '₹1,59,900', img: '/iphone.jpg' },
  { id: 2, name: 'iPhone 15 Pro', category: 'iPhone', price: '₹1,34,900', img: '/iphone.jpg' },
  { id: 3, name: 'iPhone 15 Plus', category: 'iPhone', price: '₹89,900', img: '/iphone.jpg' },
  { id: 4, name: 'iPhone 15', category: 'iPhone', price: '₹79,900', img: '/iphone.jpg' },
  { id: 5, name: 'iPhone 14 Pro Max', category: 'iPhone', price: '₹1,27,999', img: '/iphone14.jpg' },
  { id: 6, name: 'iPhone 14 Pro', category: 'iPhone', price: '₹1,19,999', img: '/iphone14.jpg' },
  { id: 7, name: 'iPhone 14 Plus', category: 'iPhone', price: '₹79,900', img: '/iphone14.jpg' },
  { id: 8, name: 'iPhone 14', category: 'iPhone', price: '₹69,900', img: '/iphone14.jpg' },
  { id: 9, name: 'iPhone 13', category: 'iPhone', price: '₹59,900', img: '/iphone.jpg' },
  { id: 10, name: 'iPhone 13 mini', category: 'iPhone', price: '₹49,900', img: '/iphone.jpg' },
  { id: 11, name: 'iPhone 12', category: 'iPhone', price: '₹44,999', img: '/iphone.jpg' },
  { id: 12, name: 'iPhone 11', category: 'iPhone', price: '₹37,999', img: '/iphone.jpg' },
  { id: 13, name: 'iPhone SE (3rd Gen) 5G', category: 'iPhone', price: '₹49,900', img: '/iphone.jpg' },

  // SAMSUNG
  { id: 14, name: 'Samsung Galaxy S24 Ultra 5G', category: 'Samsung', price: '₹1,29,999', img: '/samsung.jpg' },
  { id: 15, name: 'Samsung Galaxy S24+ 5G', category: 'Samsung', price: '₹99,999', img: '/samsung.jpg' },
  { id: 16, name: 'Samsung Galaxy S24 5G', category: 'Samsung', price: '₹79,999', img: '/samsung.jpg' },
  { id: 17, name: 'Samsung Galaxy S23 Ultra 5G', category: 'Samsung', price: '₹1,09,999', img: '/samsung.jpg' },
  { id: 18, name: 'Samsung Galaxy S23 FE 5G', category: 'Samsung', price: '₹54,999', img: '/samsung.jpg' },
  { id: 19, name: 'Samsung Galaxy Z Fold 5 5G', category: 'Samsung', price: '₹1,54,999', img: '/samsung.jpg' },
  { id: 20, name: 'Samsung Galaxy Z Flip 5 5G', category: 'Samsung', price: '₹99,999', img: '/samsung.jpg' },
  { id: 21, name: 'Samsung Galaxy A55 5G', category: 'Samsung', price: '₹39,999', img: '/samsung_a54.jpg' },
  { id: 22, name: 'Samsung Galaxy A35 5G', category: 'Samsung', price: '₹30,999', img: '/samsung_a54.jpg' },
  { id: 23, name: 'Samsung Galaxy A54 5G', category: 'Samsung', price: '₹35,999', img: '/samsung_a54.jpg' },
  { id: 24, name: 'Samsung Galaxy A34 5G', category: 'Samsung', price: '₹27,999', img: '/samsung_a54.jpg' },
  { id: 25, name: 'Samsung Galaxy A15 5G', category: 'Samsung', price: '₹19,499', img: '/samsung_a54.jpg' },
  { id: 26, name: 'Samsung Galaxy A15 4G', category: 'Samsung', price: '₹17,999', img: '/samsung_a54.jpg' },
  { id: 27, name: 'Samsung Galaxy A05s 4G', category: 'Samsung', price: '₹13,999', img: '/samsung_a54.jpg' },
  { id: 28, name: 'Samsung Galaxy M55 5G', category: 'Samsung', price: '₹26,999', img: '/samsung_a54.jpg' },
  { id: 29, name: 'Samsung Galaxy M34 5G', category: 'Samsung', price: '₹15,999', img: '/samsung_a54.jpg' },
  { id: 30, name: 'Samsung Galaxy M14 5G', category: 'Samsung', price: '₹12,499', img: '/samsung_a54.jpg' },
  { id: 31, name: 'Samsung Galaxy F54 5G', category: 'Samsung', price: '₹24,999', img: '/samsung_a54.jpg' },
  { id: 32, name: 'Samsung Galaxy F15 5G', category: 'Samsung', price: '₹12,999', img: '/samsung_a54.jpg' },

  // VIVO
  { id: 33, name: 'Vivo X100 Pro 5G', category: 'Vivo', price: '₹89,999', img: '/vivo.jpg' },
  { id: 34, name: 'Vivo X100 5G', category: 'Vivo', price: '₹63,999', img: '/vivo.jpg' },
  { id: 35, name: 'Vivo V30 Pro 5G', category: 'Vivo', price: '₹41,999', img: '/vivo.jpg' },
  { id: 36, name: 'Vivo V30 5G', category: 'Vivo', price: '₹33,999', img: '/vivo.jpg' },
  { id: 37, name: 'Vivo V29 Pro 5G', category: 'Vivo', price: '₹39,999', img: '/vivo.jpg' },
  { id: 38, name: 'Vivo V29 5G', category: 'Vivo', price: '₹32,999', img: '/vivo.jpg' },
  { id: 39, name: 'Vivo V29e 5G', category: 'Vivo', price: '₹25,999', img: '/vivo.jpg' },
  { id: 40, name: 'Vivo T3 5G', category: 'Vivo', price: '₹19,999', img: '/vivo.jpg' },
  { id: 41, name: 'Vivo T2 Pro 5G', category: 'Vivo', price: '₹23,999', img: '/vivo.jpg' },
  { id: 42, name: 'Vivo Y200e 5G', category: 'Vivo', price: '₹19,999', img: '/vivo.jpg' },
  { id: 43, name: 'Vivo Y28 5G', category: 'Vivo', price: '₹13,999', img: '/vivo.jpg' },
  { id: 44, name: 'Vivo Y17s 4G', category: 'Vivo', price: '₹10,499', img: '/vivo.jpg' },
  { id: 45, name: 'Vivo Y16 4G', category: 'Vivo', price: '₹9,999', img: '/vivo.jpg' },

  // OPPO
  { id: 46, name: 'Oppo Find N3 Flip 5G', category: 'Oppo', price: '₹94,999', img: '/oppo.jpg' },
  { id: 47, name: 'Oppo Reno 11 Pro 5G', category: 'Oppo', price: '₹39,999', img: '/oppo.jpg' },
  { id: 48, name: 'Oppo Reno 11 5G', category: 'Oppo', price: '₹29,999', img: '/oppo.jpg' },
  { id: 49, name: 'Oppo Reno 10 Pro 5G', category: 'Oppo', price: '₹37,999', img: '/oppo.jpg' },
  { id: 50, name: 'Oppo Reno 10 5G', category: 'Oppo', price: '₹32,999', img: '/oppo.jpg' },
  { id: 51, name: 'Oppo F25 Pro 5G', category: 'Oppo', price: '₹23,999', img: '/oppo.jpg' },
  { id: 52, name: 'Oppo F23 5G', category: 'Oppo', price: '₹22,999', img: '/oppo.jpg' },
  { id: 53, name: 'Oppo A79 5G', category: 'Oppo', price: '₹19,999', img: '/oppo.jpg' },
  { id: 54, name: 'Oppo A59 5G', category: 'Oppo', price: '₹13,999', img: '/oppo.jpg' },
  { id: 55, name: 'Oppo A38 4G', category: 'Oppo', price: '₹12,999', img: '/oppo.jpg' },
  { id: 56, name: 'Oppo A18 4G', category: 'Oppo', price: '₹9,999', img: '/oppo.jpg' },

  // REALME
  { id: 57, name: 'Realme 12 Pro+ 5G', category: 'Realme', price: '₹29,999', img: '/realme.jpg' },
  { id: 58, name: 'Realme 12 Pro 5G', category: 'Realme', price: '₹25,999', img: '/realme.jpg' },
  { id: 59, name: 'Realme 12+ 5G', category: 'Realme', price: '₹20,999', img: '/realme.jpg' },
  { id: 60, name: 'Realme 12 5G', category: 'Realme', price: '₹16,999', img: '/realme.jpg' },
  { id: 61, name: 'Realme 11 Pro+ 5G', category: 'Realme', price: '₹27,999', img: '/realme.jpg' },
  { id: 62, name: 'Realme 11 Pro 5G', category: 'Realme', price: '₹23,999', img: '/realme.jpg' },
  { id: 63, name: 'Realme 11 5G', category: 'Realme', price: '₹18,999', img: '/realme.jpg' },
  { id: 64, name: 'Realme Narzo 70 Pro 5G', category: 'Realme', price: '₹19,999', img: '/realme.jpg' },
  { id: 65, name: 'Realme Narzo 60x 5G', category: 'Realme', price: '₹12,999', img: '/realme.jpg' },
  { id: 66, name: 'Realme C67 5G', category: 'Realme', price: '₹13,999', img: '/realme.jpg' },
  { id: 67, name: 'Realme C55 4G', category: 'Realme', price: '₹10,999', img: '/realme.jpg' },
  { id: 68, name: 'Realme C53 4G', category: 'Realme', price: '₹9,999', img: '/realme.jpg' },

  // REDMI / XIAOMI
  { id: 69, name: 'Xiaomi 14 Ultra 5G', category: 'Redmi', price: '₹99,999', img: '/redmi.jpg' },
  { id: 70, name: 'Xiaomi 14 5G', category: 'Redmi', price: '₹69,999', img: '/redmi.jpg' },
  { id: 71, name: 'Redmi Note 13 Pro+ 5G', category: 'Redmi', price: '₹31,999', img: '/redmi.jpg' },
  { id: 72, name: 'Redmi Note 13 Pro 5G', category: 'Redmi', price: '₹25,999', img: '/redmi.jpg' },
  { id: 73, name: 'Redmi Note 13 5G', category: 'Redmi', price: '₹17,999', img: '/redmi.jpg' },
  { id: 74, name: 'Redmi Note 13 4G', category: 'Redmi', price: '₹13,999', img: '/redmi.jpg' },
  { id: 75, name: 'Redmi Note 12 Pro 5G', category: 'Redmi', price: '₹23,999', img: '/redmi.jpg' },
  { id: 76, name: 'Redmi Note 12 5G', category: 'Redmi', price: '₹15,999', img: '/redmi.jpg' },
  { id: 77, name: 'Redmi 13C 5G', category: 'Redmi', price: '₹10,999', img: '/redmi.jpg' },
  { id: 78, name: 'Redmi 13C 4G', category: 'Redmi', price: '₹8,999', img: '/redmi.jpg' },
  { id: 79, name: 'Redmi 12 5G', category: 'Redmi', price: '₹11,999', img: '/redmi.jpg' },
  { id: 80, name: 'Redmi A3 4G', category: 'Redmi', price: '₹7,299', img: '/redmi.jpg' },

  // ONEPLUS
  { id: 81, name: 'OnePlus 12 5G', category: 'OnePlus', price: '₹64,999', img: '/oneplus.jpg' },
  { id: 82, name: 'OnePlus 12R 5G', category: 'OnePlus', price: '₹39,999', img: '/oneplus.jpg' },
  { id: 83, name: 'OnePlus Open 5G', category: 'OnePlus', price: '₹1,39,999', img: '/oneplus.jpg' },
  { id: 84, name: 'OnePlus 11 5G', category: 'OnePlus', price: '₹56,999', img: '/oneplus.jpg' },
  { id: 85, name: 'OnePlus 11R 5G', category: 'OnePlus', price: '₹35,999', img: '/oneplus.jpg' },
  { id: 86, name: 'OnePlus Nord CE 4 5G', category: 'OnePlus', price: '₹24,999', img: '/oneplus.jpg' },
  { id: 87, name: 'OnePlus Nord CE 3 Lite 5G', category: 'OnePlus', price: '₹17,999', img: '/oneplus.jpg' },
  { id: 88, name: 'OnePlus Nord 3 5G', category: 'OnePlus', price: '₹28,999', img: '/oneplus.jpg' },

  // MOTOROLA
  { id: 89, name: 'Motorola Edge 50 Pro 5G', category: 'Motorola', price: '₹31,999', img: '/motorola.jpg' },
  { id: 90, name: 'Motorola Edge 40 Neo 5G', category: 'Motorola', price: '₹22,999', img: '/motorola.jpg' },
  { id: 91, name: 'Motorola Edge 40 5G', category: 'Motorola', price: '₹26,999', img: '/motorola.jpg' },
  { id: 92, name: 'Moto G84 5G', category: 'Motorola', price: '₹18,999', img: '/motorola.jpg' },
  { id: 93, name: 'Moto G54 5G', category: 'Motorola', price: '₹14,999', img: '/motorola.jpg' },
  { id: 94, name: 'Moto G34 5G', category: 'Motorola', price: '₹10,999', img: '/motorola.jpg' },
  { id: 95, name: 'Moto G24 Power 4G', category: 'Motorola', price: '₹8,999', img: '/motorola.jpg' },
  { id: 96, name: 'Motorola Razr 40 Ultra 5G', category: 'Motorola', price: '₹79,999', img: '/motorola.jpg' },

  // ACCESSORIES
  { id: 97, name: 'Apple AirPods Pro (2nd Gen)', category: 'Accessories', price: '₹24,900', img: '/airpods.jpg' },
  { id: 98, name: 'Apple Watch Series 9', category: 'Accessories', price: '₹41,900', img: '/accessories.jpg' },
  { id: 99, name: 'Samsung Galaxy Watch 6', category: 'Accessories', price: '₹29,999', img: '/accessories.jpg' },
  { id: 100, name: 'Samsung Galaxy Buds 2 Pro', category: 'Accessories', price: '₹15,999', img: '/airpods.jpg' }
];

function downloadImage(url, dest) {
  return new Promise((resolve) => {
    const file = fsSync.createWriteStream(dest);
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (response) => {
      if (response.statusCode === 200) {
        response.pipe(file);
        file.on('finish', () => { file.close(resolve(true)); });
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
  console.log("Starting Puppeteer Scraper...");
  
  const publicFolder = './public/scraped_phones';
  if (!fsSync.existsSync(publicFolder)) {
    fsSync.mkdirSync(publicFolder, { recursive: true });
  }

  const browser = await puppeteer.launch({ 
    headless: 'new',
    executablePath: 'C:\\\\Users\\\\KJESH\\\\Desktop\\\\website for business narasapur geethams shop\\\\chrome\\\\win64-151.0.7922.34\\\\chrome-win64\\\\chrome.exe'
  });
  const page = await browser.newPage();
  
  const updatedProducts = [];

  for (let i = 0; i < products.length; i++) {
    const product = products[i];
    console.log(`[${i+1}/${products.length}] Fetching image for: ${product.name}...`);
    const query = encodeURIComponent(`${product.name} official phone render`);
    
    // We use duckduckgo image search directly, it doesn't heavily block stealth puppeteer
    try {
      await page.goto(`https://duckduckgo.com/?q=${query}&iar=images&iax=images&ia=images`, { waitUntil: 'domcontentloaded', timeout: 30000 });
      
      await page.waitForSelector('img', { timeout: 10000 });
      await new Promise(r => setTimeout(r, 1000));
      
      let imgUrl = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll('img'));
        const valid = imgs.find(img => img.src && img.src.includes('external-content.duckduckgo.com/iu/?u='));
        return valid ? valid.src : null;
      });
      
      if (imgUrl && imgUrl.startsWith('//')) {
        imgUrl = 'https:' + imgUrl;
      }

      if (imgUrl) {
        const safeName = product.name.replace(/[^a-z0-9]/gi, '_').toLowerCase();
        const fileName = `${safeName}.jpg`;
        const dest = `${publicFolder}/${fileName}`;
        
        const success = await downloadImage(imgUrl, dest);
        if (success) {
          product.img = `/scraped_phones/${fileName}`;
        }
      }
    } catch (e) {
      console.log(`Failed to fetch for ${product.name}: ${e.message}`);
    }
    
    updatedProducts.push(product);
    await new Promise(r => setTimeout(r, 2000));
  }

  await browser.close();
  
  const content = `export const initialProducts = ${JSON.stringify(updatedProducts, null, 2)};\\n`;
  await fs.writeFile('./src/data/products.js', content, 'utf8');
  console.log('Finished updating products.js and downloading photos via Puppeteer!');
}

run();
