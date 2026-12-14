// Demo orders API for Acme Coffee. Dummy data only.
const http = require("http");

const FREE_SHIPPING_THRESHOLD = 25;
const SHIPPING_FEE = 3.5;

const orders = [
  { id: 1, item: "Flat white", subtotal: 4.5 },
  { id: 2, item: "Cold brew", subtotal: 5.0 },
  { id: 3, item: "Beans subscription", subtotal: 32.0 },
];

// Orders over $25 ship free.
function withShipping(order) {
  const shipping = order.subtotal > FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  return { ...order, shipping, total: order.subtotal + shipping };
}

http
  .createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");
    const byId = req.url.match(/^\/orders\/(\d+)$/);
    if (req.method === "GET" && req.url === "/orders") {
      res.end(JSON.stringify(orders.map(withShipping)));
    } else if (req.method === "GET" && byId) {
      const order = orders.find((o) => o.id === Number(byId[1]));
      if (!order) {
        res.statusCode = 404;
        res.end(JSON.stringify({ error: "Order not found" }));
        return;
      }
      res.end(JSON.stringify(withShipping(order)));
    } else {
      res.statusCode = 404;
      res.end(JSON.stringify({ error: "Not found" }));
    }
  })
  .listen(3000);
