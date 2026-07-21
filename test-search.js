const https = require('https');

function fetchHTML(url) {
  return new Promise((resolve, reject) => {
    https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
      }
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function test() {
  const query = encodeURIComponent("iPhone 15 Pro Max phone front view");
  const html = await fetchHTML(`https://html.duckduckgo.com/html/?q=${query}`);
  // Try to find image URLs. DuckDuckGo HTML version might not have images directly, maybe try a different source.
  console.log(html.substring(0, 1000));
}

test();
