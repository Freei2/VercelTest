const rates = require('../json/gacha_rate.json');
const items = require('../json/items.json');
const rands = require('../libs/random'); 

function onRequestGacha(resp) {
  const pulledResult = rands.drawGacha(rates, items);

  resp.writeHead(200, { 'Content-Type': 'application/json' });

  resp.write(JSON.stringify({
    success: true,
    result: pulledResult
  }));
  
  resp.end();
}

module.exports = {
  onRequestGacha
}