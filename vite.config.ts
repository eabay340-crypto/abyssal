import fs from "node:fs";
import path from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

type Submission = {
  id: string;
  source: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
  read: boolean;
};

const DATA_DIR = path.resolve(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "submissions.json");

function ensureStore(): Submission[] {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, "[]", "utf8");
    return [];
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(DATA_FILE, "utf8")) as Submission[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStore(items: Submission[]) {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(items, null, 2), "utf8");
}

function readBody(req: import("http").IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on("data", (c) => chunks.push(Buffer.from(c)));
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function cors(res: import("http").ServerResponse) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PATCH,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

function inboxApiPlugin(): Plugin {
  return {
    name: "abyssal-inbox-api",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url ?? "";
        if (!url.startsWith("/api/submissions")) return next();

        cors(res);
        if (req.method === "OPTIONS") {
          res.statusCode = 204;
          res.end();
          return;
        }

        try {
          if (req.method === "GET") {
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ submissions: ensureStore() }));
            return;
          }

          if (req.method === "POST") {
            const raw = await readBody(req);
            const body = JSON.parse(raw || "{}") as Partial<Submission>;
            const submission: Submission = {
              id:
                body.id ||
                `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
              source: String(body.source || "Bilinmeyen"),
              name: String(body.name || "").trim(),
              email: String(body.email || "").trim(),
              message: String(body.message || "").trim(),
              createdAt: body.createdAt || new Date().toISOString(),
              read: Boolean(body.read),
            };

            if (!submission.name || !submission.email || !submission.message) {
              res.statusCode = 400;
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ error: "Eksik alan" }));
              return;
            }

            const items = ensureStore().filter((s) => s.id !== submission.id);
            items.unshift(submission);
            writeStore(items);

            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ ok: true, submission }));
            return;
          }

          if (req.method === "PATCH") {
            const raw = await readBody(req);
            const body = JSON.parse(raw || "{}") as {
              id?: string;
              read?: boolean;
            };
            if (!body.id) {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: "id gerekli" }));
              return;
            }
            writeStore(
              ensureStore().map((s) =>
                s.id === body.id ? { ...s, read: Boolean(body.read) } : s,
              ),
            );
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ ok: true }));
            return;
          }

          if (req.method === "DELETE") {
            const id = new URL(url, "http://localhost").searchParams.get("id");
            if (!id) {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: "id gerekli" }));
              return;
            }
            writeStore(ensureStore().filter((s) => s.id !== id));
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ ok: true }));
            return;
          }

          res.statusCode = 405;
          res.end(JSON.stringify({ error: "Method not allowed" }));
        } catch (err) {
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json");
          res.end(
            JSON.stringify({
              error: err instanceof Error ? err.message : "Server error",
            }),
          );
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), inboxApiPlugin()],
});
