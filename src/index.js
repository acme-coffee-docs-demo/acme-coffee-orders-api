// Demo orders API for Acme Coffee. Dummy data only.
const http = require("http");

const FREE_SHIPPING_THRESHOLD = 25;
const SHIPPING_FEE = 3.5;

// Gift subscriptions (feature flag "gift_subscriptions"): off for everyone until launch.
const GIFT_SUBSCRIPTIONS_ENABLED = false;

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
    let raw = "";
    req.on("data", (chunk) => { raw += chunk; });
    req.on("end", () => handle(req, res, raw));
  })
  .listen(3000);

function handle(req, res, raw) {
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
    } else if (req.method === "POST" && req.url === "/gifts") {
      // While the gift_subscriptions flag is off, gift orders are not available.
      if (!GIFT_SUBSCRIPTIONS_ENABLED) {
        res.statusCode = 404;
        res.end(JSON.stringify({ error: "Gift subscriptions are not available yet" }));
        return;
      }
      // Scheduled gift delivery: the buyer can choose a future delivery date with scheduledFor (YYYY-MM-DD).
      let body = {};
      try { body = raw ? JSON.parse(raw) : {}; } catch (e) { body = {}; }
      const scheduledFor = typeof body.scheduledFor === "string" ? body.scheduledFor : null;
      res.statusCode = 201;
      res.end(JSON.stringify({ gift: { id: "gift_1001", plan: "Duo", months: 3, status: "scheduled", scheduledFor } }));
    } else {
      res.statusCode = 404;
      res.end(JSON.stringify({ error: "Not found" }));
    }
}
