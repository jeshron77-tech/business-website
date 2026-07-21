import https from 'https';

function fetch91Mobiles(query) {
  return new Promise((resolve, reject) => {
    const url = `https://www.91mobiles.com/search_page.php?q=${encodeURIComponent(query)}`;
    https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8'
      }
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const match = data.match(/<img[^>]+src="([^"]+)"[^>]+class="hover_blue_link"/);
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
  const img = await fetch91Mobiles('iPhone 15 Pro Max');
  console.log("Image URL:", img);
}

run();
