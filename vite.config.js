import fs from "node:fs";
import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const USERS_FILE = path.resolve("src/data/users.json");
const ADMIN_EMAIL = "admin@example.com";

function usersFilePlugin() {
  return {
    name: "users-file-store",
    configureServer(server) {
      server.middlewares.use("/api/users", (req, res, next) => {
        if (req.method === "GET") {
          const raw = fs.existsSync(USERS_FILE)
            ? fs.readFileSync(USERS_FILE, "utf8")
            : "[]";
          res.setHeader("Content-Type", "application/json");
          res.end(raw);
          return;
        }

        if (req.method === "POST") {
          let body = "";
          req.on("data", (chunk) => {
            body += chunk;
          });
          req.on("end", () => {
            try {
              const user = JSON.parse(body);
              const email = String(user?.email || "")
                .trim()
                .toLowerCase();
              const credentialsHash = String(user?.credentialsHash || "");

              if (!email || !credentialsHash) {
                res.statusCode = 400;
                res.setHeader("Content-Type", "application/json");
                res.end(JSON.stringify({ error: "Неполные данные." }));
                return;
              }

              if (email === ADMIN_EMAIL.trim().toLowerCase()) {
                res.statusCode = 403;
                res.setHeader("Content-Type", "application/json");
                res.end(
                  JSON.stringify({ error: "Этот адрес зарезервирован." }),
                );
                return;
              }

              const users = fs.existsSync(USERS_FILE)
                ? JSON.parse(fs.readFileSync(USERS_FILE, "utf8"))
                : [];

              if (users.some((u) => u.email === email)) {
                res.statusCode = 409;
                res.setHeader("Content-Type", "application/json");
                res.end(
                  JSON.stringify({ error: "Пользователь уже существует." }),
                );
                return;
              }

              const nextUsers = [...users, { email, credentialsHash }];
              fs.mkdirSync(path.dirname(USERS_FILE), { recursive: true });
              fs.writeFileSync(
                USERS_FILE,
                JSON.stringify(nextUsers, null, 2),
                "utf8",
              );

              res.statusCode = 201;
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ ok: true }));
            } catch {
              res.statusCode = 400;
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ error: "Некорректный JSON." }));
            }
          });
          return;
        }

        next();
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), usersFilePlugin()],
});
