import https from 'https';

function fetchGsmArena(query) {
  return new Promise((resolve, reject) => {
    const url = `https://m.gsmarena.com/res.php3?sSearch=${encodeURIComponent(query)}`;
    https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Mobile/15E148 Safari/604.1'
      }
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const match = data.match(/<img src="(https:\/\/fdn2\.gsmarena\.com\/vv\/bigpic\/[^"]+)"/);
        if (match) {
           resolve(match[1]);
        } else {
           resolve(null);
        }
      });
    }).on('error', reject);
  });
}

async function run() {
  console.log("Testing GSMArena Scraper...");
  const img = await fetchGsmArena('iPhone 15 Pro Max');
  console.log("Image URL:", img);
}

run();
