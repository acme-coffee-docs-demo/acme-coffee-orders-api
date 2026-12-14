// Demo orders API for Acme Coffee. Dummy data only.
const http = require("http");

const orders = [
  { id: 1, item: "Flat white", total: 4.5 },
  { id: 2, item: "Cold brew", total: 5.0 },
];

http
  .createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");
    if (req.method === "GET" && req.url === "/orders") {
      res.end(JSON.stringify(orders));
    } else {
      res.statusCode = 404;
      res.end(JSON.stringify({ error: "Not found" }));
    }
  })
  .listen(3000);
