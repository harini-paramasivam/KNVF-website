import "dotenv/config";
import http from "node:http";
import { processRegistration } from "./registrationService.js";

const PORT = Number(process.env.PORT || 3001);

function sendJson(res, status, payload) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
  });
  res.end(JSON.stringify(payload));
}

const server = http.createServer(async (req, res) => {
  if (req.method === "GET" && req.url === "/api/health") {
    return sendJson(res, 200, { ok: true });
  }

  if (req.method === "POST" && req.url === "/api/register") {
    let raw = "";
    let tooLarge = false;
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 64 * 1024) {
        tooLarge = true;
        req.destroy();
      }
    });

    req.on("end", async () => {
      if (tooLarge) {
        return sendJson(res, 413, {
          success: false,
          error: "Request payload too large.",
        });
      }

      let body;
      try {
        body = JSON.parse(raw || "{}");
      } catch {
        return sendJson(res, 400, {
          success: false,
          error: "Invalid JSON request body.",
        });
      }

      const result = await processRegistration(body);
      return sendJson(res, result.status, result.body);
    });
    return;
  }

  return sendJson(res, 404, { success: false, error: "Not found" });
});

server.listen(PORT, () => {
  console.log(`KNVF registration API listening on http://localhost:${PORT}`);
});
