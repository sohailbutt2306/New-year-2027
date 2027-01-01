const express = require("express");
const rateLimit = require("express-rate-limit");

const app = express();
const PORT = process.env.PORT || 3000;
const OWNER_EMAIL = "Sohail.butt2306@gmail.com";

app.set("trust proxy", 1);
app.use(express.json({ limit: "10kb" }));
app.use(express.static("public", { extensions: ["html"] }));

const locationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false
});

app.post("/send-location", locationLimiter, async (req, res) => {
  const { latitude, longitude, accuracy, sharedAt, device } = req.body || {};
  const valid = n => typeof n === "number" && Number.isFinite(n);

  if (!valid(latitude) || latitude < -90 || latitude > 90 ||
      !valid(longitude) || longitude < -180 || longitude > 180 ||
      !valid(accuracy) || accuracy < 0 ||
      typeof sharedAt !== "string" || sharedAt.length > 80 ||
      typeof device !== "string" || device.length > 300) {
    return res.status(400).json({ error: "Invalid location details." });
  }

  if (!process.env.RESEND_API_KEY || !process.env.FROM_EMAIL) {
    return res.status(503).json({ error: "Email service is not configured yet." });
  }

  const mapsUrl = `https://www.google.com/maps?q=${latitude},${longitude}`;
  const text = [
    "A person has chosen to share their current location with you.",
    "",
    `Latitude: ${latitude}`,
    `Longitude: ${longitude}`,
    `Reported GPS accuracy: ${Math.round(accuracy)} metres`,
    `Shared at: ${sharedAt}`,
    `Device/browser: ${device}`,
    "",
    `Open location in Google Maps: ${mapsUrl}`,
    "",
    "The visitor approved the browser location permission before sharing."
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: process.env.FROM_EMAIL,
        to: [OWNER_EMAIL],
        subject: "Location voluntarily shared from your New Year greeting",
        text
      })
    });

    if (!response.ok) {
      console.error("Email provider error:", await response.text());
      return res.status(502).json({ error: "The email could not be sent." });
    }
    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Unable to send the email." });
  }
});

app.get("/health", (_req, res) => res.json({ ok: true }));
app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
