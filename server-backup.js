require("dotenv").config();

const http = require("http");

const PORT = 3000;

const server = http.createServer((req, res) => {

  // CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // Browser OPTIONS request
  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  // API test
  if (req.method === "GET" && req.url === "/") {

    res.writeHead(200, {
      "Content-Type": "application/json"
    });

    res.end(JSON.stringify({
      message: "YouStartX API is working 🚀"
    }));

    return;
  }

  // AI Mentor demo
  if (req.method === "POST" && req.url === "/api/chat") {

    let body = "";

    req.on("data", chunk => {
      body += chunk;
    });

    req.on("end", () => {

      let data = {};

      try {
        data = JSON.parse(body);
      } catch {
        data = {};
      }

      const message = data.message || "";

      let reply =
        "I'm your YouStartX AI Mentor! 🧠🚀 ";

      if (message.toLowerCase().includes("python")) {

        reply +=
          "Start with Python basics: variables, data types, conditions, loops, and functions.";

      } else if (
        message.toLowerCase().includes("programming")
      ) {

        reply +=
          "For programming, start with the fundamentals, then practice with small projects.";

      } else if (
        message.toLowerCase().includes("english")
      ) {

        reply +=
          "For English, start with vocabulary, basic grammar, listening, and daily speaking practice.";

      } else {

        reply +=
          "Tell me your goal and current level, and I'll help you choose your next step.";

      }

      res.writeHead(200, {
        "Content-Type": "application/json"
      });

      res.end(JSON.stringify({
        reply: reply
      }));

    });

    return;
  }


  // Unknown route
  res.writeHead(404, {
    "Content-Type": "application/json"
  });

  res.end(JSON.stringify({
    error: "Route not found"
  }));

});


server.listen(PORT, () => {

  console.log(
    `YouStartX server running at http://localhost:${PORT}`
  );

});