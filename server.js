require("dotenv").config();
const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;
const publicDir = path.join(__dirname, "public");
app.disable("x-powered-by");
app.use(helmet({ contentSecurityPolicy: { directives: {
  defaultSrc: ["'self'"], scriptSrc: ["'self'"],
  styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
  fontSrc: ["'self'", "https://fonts.gstatic.com", "data:"],
  imgSrc: ["'self'", "data:", "https://images.unsplash.com", "https://plus.unsplash.com"],
  connectSrc: ["'self'"], frameSrc: ["https://www.google.com"], objectSrc: ["'none'"], upgradeInsecureRequests: []
}}}));
app.use(express.json({ limit: "20kb" }));
app.use(express.urlencoded({ extended: false, limit: "20kb" }));
app.use(express.static(publicDir, { maxAge: process.env.NODE_ENV === "production" ? "7d" : 0, etag: true }));
const enquiryLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 8, standardHeaders: "draft-7", legacyHeaders: false, message: { ok: false, message: "Too many enquiries. Please try again later." } });
const enquiries = []; // Demo only; connect a database before production.
app.get("/privacy", (_req, res) => res.sendFile(path.join(publicDir, "privacy.html")));
app.get("/terms", (_req, res) => res.sendFile(path.join(publicDir, "terms.html")));
app.get("/about", (_req, res) => res.sendFile(path.join(publicDir, "about.html")));
app.get("/services", (_req, res) => res.sendFile(path.join(publicDir, "services.html")));
app.get("/mission", (_req, res) => res.sendFile(path.join(publicDir, "mission.html")));
app.get("/community", (_req, res) => res.sendFile(path.join(publicDir, "community.html")));
app.get("/why-us", (_req, res) => res.sendFile(path.join(publicDir, "why-us.html")));
app.get("/health-tips", (_req, res) => res.sendFile(path.join(publicDir, "health-tips.html")));
app.get("/contact", (_req, res) => res.sendFile(path.join(publicDir, "contact.html")));
app.get("/api/health", (_req, res) => res.json({ ok: true, service: "SMASTA CARE PHARMACY website" }));
app.post("/api/enquiries", enquiryLimiter, (req, res) => {
  const { name, phone, topic, message } = req.body || {};
  const clean = (v, max) => String(v || "").trim().slice(0, max);
  const enquiry = { name: clean(name, 80), phone: clean(phone, 30), topic: clean(topic, 60), message: clean(message, 1000), createdAt: new Date().toISOString() };
  if (!enquiry.name || !enquiry.phone || !enquiry.message) return res.status(400).json({ ok: false, message: "Please provide your name, phone number and message." });
  enquiries.push(enquiry);
  console.log("New website enquiry:", enquiry);
  return res.status(201).json({ ok: true, message: "Thank you. Your enquiry has been received." });
});
app.get("*", (_req, res) => res.sendFile(path.join(publicDir, "index.html")));
app.listen(PORT, () => console.log(`SMASTA CARE PHARMACY website running at http://localhost:${PORT}`));
