const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const PORT = process.env.PORT || 3000;

const ROOT = __dirname;
const USERS_FILE = path.join(ROOT, "users.json");

const server = http.createServer((req, res) => {

    // CORS
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader(
        "Access-Control-Allow-Methods",
        "GET, POST, OPTIONS"
    );
    res.setHeader(
        "Access-Control-Allow-Headers",
        "Content-Type"
    );

    // OPTIONS
    if (req.method === "OPTIONS") {
        res.writeHead(204);
        res.end();
        return;
    }


    // =========================
    // HOME / API TEST
    // =========================

    if (req.method === "GET" && req.url === "/") {

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify({
            message: "YouStartX API is working 🚀"
        }));

        return;
    }


    // =========================
    // LOGIN PAGE
    // =========================

    if (req.method === "GET" && req.url === "/login.html") {

        const loginFile =
            path.join(ROOT, "login.html");

        fs.readFile(loginFile, (err, data) => {

            if (err) {

                console.error(err);

                res.writeHead(500, {
                    "Content-Type": "text/plain"
                });

                res.end("login.html topilmadi");

                return;
            }

            res.writeHead(200, {
                "Content-Type": "text/html; charset=utf-8"
            });

            res.end(data);
        });

        return;
    }


    // =========================
    // MAIN APP
    // =========================

    if (req.method === "GET" && req.url === "/YouX.html") {

        const appFile =
            path.join(ROOT, "YouX.html");

        fs.readFile(appFile, (err, data) => {

            if (err) {

                console.error(err);

                res.writeHead(404, {
                    "Content-Type": "text/plain"
                });

                res.end("YouX.html topilmadi");

                return;
            }

            res.writeHead(200, {
                "Content-Type": "text/html; charset=utf-8"
            });

            res.end(data);
        });

        return;
    }


    // =========================
    // REGISTER
    // =========================

    if (
        req.method === "POST" &&
        req.url === "/api/register"
    ) {

        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {

            try {

                const data = JSON.parse(body);

                const email =
                    (data.email || "").trim().toLowerCase();

                const password =
                    data.password || "";


                // Validation

                if (!email || !password) {

                    res.writeHead(400, {
                        "Content-Type":
                            "application/json"
                    });

                    res.end(JSON.stringify({
                        success: false,
                        error:
                            "Email va password kiriting."
                    }));

                    return;
                }


                if (password.length < 6) {

                    res.writeHead(400, {
                        "Content-Type":
                            "application/json"
                    });

                    res.end(JSON.stringify({
                        success: false,
                        error:
                            "Password kamida 6 ta belgidan iborat bo'lishi kerak."
                    }));

                    return;
                }


                // Read users

                let users = [];

                if (fs.existsSync(USERS_FILE)) {

                    try {

                        const file =
                            fs.readFileSync(
                                USERS_FILE,
                                "utf8"
                            );

                        users =
                            file ? JSON.parse(file) : [];

                    } catch {

                        users = [];
                    }
                }


                // Existing user

                const existingUser =
                    users.find(
                        user =>
                            user.email === email
                    );


                if (existingUser) {

                    res.writeHead(400, {
                        "Content-Type":
                            "application/json"
                    });

                    res.end(JSON.stringify({
                        success: false,
                        error:
                            "Bu email bilan account allaqachon mavjud."
                    }));

                    return;
                }


                // Hash password

                const hashedPassword =
                    crypto
                        .createHash("sha256")
                        .update(password)
                        .digest("hex");


                // New user

                const newUser = {

                    id: Date.now(),

                    email: email,

                    password: hashedPassword,

                    createdAt:
                        new Date().toISOString()

                };


                users.push(newUser);


                // Save users

                fs.writeFileSync(
                    USERS_FILE,
                    JSON.stringify(
                        users,
                        null,
                        2
                    )
                );


                res.writeHead(201, {
                    "Content-Type":
                        "application/json"
                });

                res.end(JSON.stringify({

                    success: true,

                    message:
                        "Account muvaffaqiyatli yaratildi!"

                }));


            } catch (error) {

                console.error(error);

                res.writeHead(500, {
                    "Content-Type":
                        "application/json"
                });

                res.end(JSON.stringify({

                    success: false,

                    error:
                        "Server xatosi."

                }));
            }

        });

        return;
    }


    // =========================
    // AI MENTOR
    // =========================

    if (
        req.method === "POST" &&
        req.url === "/api/chat"
    ) {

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


            const message =
                (data.message || "").trim();


            let reply =
                "I'm your YouStartX AI Mentor! 🧠🚀 ";


            const lower =
                message.toLowerCase();


            if (
                lower.includes("python")
            ) {

                reply +=
                    "Start with Python basics: variables, data types, conditions, loops, and functions.";

            }

            else if (
                lower.includes("programming") ||
                lower.includes("dasturlash")
            ) {

                reply +=
                    "For programming, start with fundamentals, then practice with small projects.";

            }

            else if (
                lower.includes("english") ||
                lower.includes("ingliz")
            ) {

                reply +=
                    "For English, start with vocabulary, basic grammar, listening, and daily speaking practice.";

            }

            else {

                reply +=
                    "Tell me your goal and current level, and I'll help you choose your next step.";

            }


            res.writeHead(200, {

                "Content-Type":
                    "application/json"

            });


            res.end(JSON.stringify({

                reply: reply

            }));

        });

        return;
    }


    // =========================
    // 404
    // =========================

    res.writeHead(404, {

        "Content-Type":
            "application/json"

    });


    res.end(JSON.stringify({

        error:
            "Route not found"

    }));

});


// =========================
// START SERVER
// =========================

server.listen(PORT, () => {

    console.log(
        `YouStartX server running at http://localhost:${PORT}`
    );

});
