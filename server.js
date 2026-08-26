
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

require("dotenv").config();

const http = require("http");
const PORT = 3000;

const USERS_FILE = path.join(__dirname, "users.json");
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

// Login page
if (req.method === "GET" && req.url === "/login.html") {

  fs.readFile("login.html", (err, data) => {

    if (err) {
      res.writeHead(500);
      res.end("login.html topilmadi");
      return;
    }

    res.writeHead(200, {
      "Content-Type": "text/html"
    });

    res.end(data);
  });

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


// Register new user
if (req.method === "POST" && req.url === "/api/register") {

    let body = "";

    req.on("data", chunk => {
        body += chunk;
    });

    req.on("end", () => {

        try {

            const data = JSON.parse(body);

            const email = (data.email || "").trim();
            const password = data.password || "";

            if (!email || !password) {

                res.writeHead(400, {
                    "Content-Type": "application/json"
                });

                res.end(JSON.stringify({
                    success: false,
                    message: "Email va password kiriting."
                }));

                return;
            }

            let users = [];

            if (fs.existsSync(USERS_FILE)) {
                users = JSON.parse(
                    fs.readFileSync(USERS_FILE, "utf8")
                );
            }

            const existingUser = users.find(
                user => user.email === email
            );

            if (existingUser) {

                res.writeHead(400, {
                    "Content-Type": "application/json"
                });

                res.end(JSON.stringify({
                    success: false,
                    message: "Bu email bilan account allaqachon mavjud."
                }));

                return;
            }

            const hashedPassword = crypto
                .createHash("sha256")
                .update(password)
                .digest("hex");

            const newUser = {
                id: Date.now(),
                email: email,
                password: hashedPassword,
                createdAt: new Date().toISOString()
            };

            users.push(newUser);

            fs.writeFileSync(
                USERS_FILE,
                JSON.stringify(users, null, 2)
            );

            res.writeHead(201, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify({
                success: true,
                message: "Account muvaffaqiyatli yaratildi!"
            }));

        } catch (error) {

            console.error(error);

            res.writeHead(500, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify({
                success: false,
                message: "Server xatosi."
            }));
        }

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