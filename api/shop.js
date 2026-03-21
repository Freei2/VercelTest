// ตั้งค่าแพ็คเกจร้านค้า (มีแค่ 2 แพ็ค)
const shopItems = [
    { "item_id": 201, "name": "Basic Crystal Pack", "price_gold": 10000, "reward_crystal": 100 },
    { "item_id": 202, "name": "Gacha Crystal Pack", "price_gold": 140000, "reward_crystal": 1600 } // พอดีสำหรับสุ่ม 1 โรล
];

function getShop(resp) {
    resp.writeHead(200, { 'Content-Type': 'application/json' });
    resp.write(JSON.stringify(shopItems));
    resp.end();
}

function buyItem(req, resp, body) {
    const requestData = JSON.parse(body);
    
    const itemToBuy = shopItems.find(item => item.item_id === requestData.item_id);

    if (itemToBuy) {
        resp.writeHead(200, { 'Content-Type': 'application/json' });
        resp.write(JSON.stringify({ 
            success: true, 
            message: `Successfully bought ${itemToBuy.name}`,
            reward_crystal: itemToBuy.reward_crystal,
            cost_gold: itemToBuy.price_gold
        }));
    } else {
        resp.writeHead(400, { 'Content-Type': 'application/json' });
        resp.write(JSON.stringify({ 
            success: false, 
            message: "Item not found" 
        }));
    }
    resp.end();
}

module.exports = {
    getShop,
    buyItem
}