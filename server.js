const http = require('http')
const api_gacha = require('./api/gacha')
const api_shop = require('./api/shop')
// ---------------------------------------------------------------

const PORT = process.env.PORT || 9888

// ---------------------------------------------------------------
function parseBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            resolve(body);
        });
    });
}

async function onClientRequest(req,resp)
{
    const pathname = req.url.split('?')[0]

    // ---------------- SHOP ----------------
    if (req.method === 'GET' && pathname === '/api/shop') {
        return api_shop.getShop(resp)
    }

    if (req.method === 'POST' && pathname === '/api/S') {
        const body = await parseBody(req) 
        return api_shop.buyItem(req, resp, body)
    }

    // ---------------- GACHA ----------------
    if(req.method === 'POST' && pathname === '/api/gacha/open') {
        return api_gacha.onRequestGacha(resp) 
    }

    resp.writeHead(404, { 'Content-Type' : 'application/json' })
    resp.end(JSON.stringify({ message: "Route not found" }))
}

// ---------------------------------------------------------------
const server = http.createServer( onClientRequest )
server.listen(PORT)
console.log('running on '+PORT)