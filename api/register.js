import { processRegistration } from "../server/registrationService.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ success: false, error: "Method not allowed" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body || "{}");
    } catch {
      return res.status(400).json({ success: false, error: "Invalid JSON request body." });
    }
  }

  const result = await processRegistration(body);
  return res.status(result.status).json(result.body);
}
