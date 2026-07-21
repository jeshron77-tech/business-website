import https from 'https';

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
  try {
    const query = encodeURIComponent("site:91mobiles.com iPhone 15 Pro Max");
    const html = await fetchHTML(`https://html.duckduckgo.com/html/?q=${query}`);
    console.log(html.substring(0, 500));
  } catch (e) {
    console.error(e);
  }
}

test();
