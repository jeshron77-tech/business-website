import https from 'https';

function fetchFlipkart(query) {
  return new Promise((resolve, reject) => {
    const url = `https://www.flipkart.com/search?q=${encodeURIComponent(query)}`;
    https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9'
      }
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        // extract image url using regex for flipkart image server
        const imgRegex = /https:\/\/rukminim2\.flixcart\.com\/image\/\d+\/\d+\/[^"']+/g;
        const matches = data.match(imgRegex);
        if (matches) {
           // Find a decently sized image
           const valid = matches.find(url => !url.includes('svg'));
           resolve(valid);
        } else {
           resolve(null);
        }
      });
    }).on('error', reject);
  });
}

async function run() {
  console.log("Testing Flipkart Scraper...");
  const img = await fetchFlipkart('iPhone 15 Pro Max');
  console.log("Image URL:", img);
}

run();
