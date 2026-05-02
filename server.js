const http = require("http");
const fs = require("fs");
const os = require("os");

http
  .createServer((req, res) => {
    const { method, url } = req;

    if (method === "GET" && url === "/updateUser") {
      const entry = `Visitor at: ${new Date().toISOString()}\n`;
      fs.appendFile("visitors.log", entry, (err) => {
        res.writeHead(err ? 500 : 200);
        res.end(err ? "Error" : entry);
      });
    } else if (method === "GET" && url === "/saveLog") {
      fs.readFile("visitors.log", "utf8", (err, data) => {
        res.writeHead(err ? 500 : 200);
        res.end(err ? "Error" : data);
      });
    } else if (method === "POST" && url === "/backup") {
      fs.copyFile("visitors.log", "backup.log", (err) => {
        res.writeHead(err ? 500 : 200);
        res.end(err ? "Error" : "Backup done");
      });
    } else if (method === "GET" && url === "/clearLog") {
      fs.writeFile("visitors.log", "", (err) => {
        res.writeHead(err ? 500 : 200);
        res.end(err ? "Error" : "Cleared");
      });
    } else if (method === "GET" && url === "/serverInfo") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          platform: os.platform(),
          arch: os.arch(),
          hostname: os.hostname(),
          totalMemory: os.totalmem(),
          freeMemory: os.freemem(),
          cpus: os.cpus().length,
          uptime: os.uptime(),
          nodeVersion: process.version,
        }),
      );
    } else {
      res.writeHead(404);
      res.end("Not Found");
    }
  })
  .listen(3000, () => console.log("Server on port 3000"));