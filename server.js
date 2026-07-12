const http = require("http");
const fs   = require("fs");
const path = require("path");
const os   = require("os");

const PORT = process.env.PORT || 8080;
const FILE = path.join(__dirname, "index.html");

http.createServer((req, res) => {
  fs.readFile(FILE, (err, data) => {
    if (err) { res.writeHead(500); res.end("Error"); return; }
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(data);
  });
}).listen(PORT, "0.0.0.0", () => {
  // Get local IPs
  const nets = os.networkInterfaces();
  const ips  = [];
  for (const iface of Object.values(nets)) {
    for (const n of iface) {
      if (n.family === "IPv4" && !n.internal) ips.push(n.address);
    }
  }
  console.log("\n========================================");
  console.log("  האתר עלה! שלח לאבא את הקישור הזה:");
  console.log("========================================");
  ips.forEach(ip => console.log(`  http://${ip}:${PORT}`));
  console.log("========================================");
  console.log("  לעצירה: Ctrl+C");
  console.log("========================================\n");
});
