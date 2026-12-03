import express from "express";
import path from "path";
import fs from "fs";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const escapeHtml = (value: unknown): string =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const STALE_PHONES = new Set(["0093788115472", "+93708224110", "+93 70 822 4110", "+93 79 111 2233"]);

const DEFAULT_CONFIG = {
  announcement: {
    en: "24/7 Care With Compassion — Your Health, Our Priority · Serving Khost from Near Sarobi Village (Postal Code: 2559)",
    ps: "۲۴/۷ د شفقت سره پاملرنه — ستاسو روغتیا زموږ لومړیتوب دی · سروبي کلي ته څېرمه، خوست، افغانستان (پوسټل کوډ: 2559)",
    dr: "مراقبت ۲۴/۷ با شفقت — سلامتی شما، اولویت ما · نزدیک قریه سروبی، خوست، افغانستان (کد پستی: 2559)",
  },
  emergencyPhone: "0093766864121",
  ambulancePhone: "0093766003480",
  generalPhone: "0093766864121",
  email: "Info@alhayatmedicalcomplex.com",
  postalCode: "2559",
  address: {
    en: "Near Sarobi Village, Khost, Afghanistan — Postal Code: 2559",
    ps: "د سروبي کلي ته څېرمه، خوست، افغانستان — پوسټل کوډ: 2559",
    dr: "نزدیک قریه سروبی، خوست، افغانستان — کد پستی: 2559",
  },
  workingHours: {
    en: "Saturday – Thursday: 8:00 AM – 5:00 PM (Emergency & Pharmacy 24/7)",
    ps: "شنبه تر پنجشنبه: د سهار ۸:۰۰ تر مازدیګر ۵:۰۰ (عاجل او درملتون ۲۴/۷)",
    dr: "شنبه تا پنجشنبه: ۸:۰۰ صبح الی ۵:۰۰ بعد از ظهر (اورژانس و داروخانه ۲۴/۷)",
  },
};

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ extended: true }));

  const DATA_DIR = path.join(process.cwd(), "db");
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  const APPOINTMENTS_FILE = path.join(DATA_DIR, "appointments.json");
  const MESSAGES_FILE = path.join(DATA_DIR, "messages.json");
  const CONFIG_FILE = path.join(DATA_DIR, "hospital_config.json");

  const readJson = (file: string, fallback: any) => {
    try {
      if (fs.existsSync(file)) {
        return JSON.parse(fs.readFileSync(file, "utf-8"));
      }
    } catch (e) {
      console.error(`Error reading ${file}:`, e);
    }
    return fallback;
  };

  const writeJson = (file: string, data: any) => {
    fs.writeFileSync(file, JSON.stringify(data, null, 2), "utf-8");
  };

  const readAppointments = () => readJson(APPOINTMENTS_FILE, []);
  const readMessages = () => readJson(MESSAGES_FILE, []);

  const readConfig = () => {
    const stored = readJson(CONFIG_FILE, null);
    if (!stored) return DEFAULT_CONFIG;
    return {
      ...DEFAULT_CONFIG,
      ...stored,
      emergencyPhone: STALE_PHONES.has(stored.emergencyPhone) ? DEFAULT_CONFIG.emergencyPhone : (stored.emergencyPhone || DEFAULT_CONFIG.emergencyPhone),
      ambulancePhone: STALE_PHONES.has(stored.ambulancePhone) ? DEFAULT_CONFIG.ambulancePhone : (stored.ambulancePhone || DEFAULT_CONFIG.ambulancePhone),
      generalPhone: STALE_PHONES.has(stored.generalPhone) ? DEFAULT_CONFIG.generalPhone : (stored.generalPhone || DEFAULT_CONFIG.generalPhone),
      email: stored.email || DEFAULT_CONFIG.email,
      postalCode: stored.postalCode || DEFAULT_CONFIG.postalCode,
    };
  };

  const sendEmailNotification = async (subject: string, textContent: string, htmlContent: string) => {
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : 587;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpSecure = process.env.SMTP_SECURE === "true";
    const emailTo = process.env.EMAIL_TO || "Info@alhayatmedicalcomplex.com";

    if (!smtpUser || !smtpPass || !smtpHost) {
      console.log(`[Email Simulated -> ${emailTo}] ${subject}`);
      return { success: true, simulated: true };
    }

    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpSecure,
        auth: { user: smtpUser, pass: smtpPass },
      });

      const info = await transporter.sendMail({
        from: `"Alhayat Medical Complex" <${smtpUser}>`,
        to: emailTo,
        subject,
        text: textContent,
        html: htmlContent,
      });

      return { success: true, messageId: info.messageId };
    } catch (error) {
      console.error("[Email Dispatch Error]", error);
      return { success: false, error: (error as Error).message };
    }
  };

  // --- API ROUTES ---
  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, service: "Alhayat Medical Complex - Khost" });
  });

  app.get("/api/config", (_req, res) => {
    res.json(readConfig());
  });

  app.post("/api/config", (req, res) => {
    writeJson(CONFIG_FILE, { ...DEFAULT_CONFIG, ...req.body });
    res.json({ success: true, message: "Configuration saved" });
  });

  app.get("/api/appointments", (_req, res) => {
    res.json(readAppointments());
  });

  app.post("/api/submit-appointment", async (req, res) => {
    const { fullName, phone, email, departmentId, doctorId, preferredDate, preferredTime, message } = req.body;
    if (!fullName || !phone || !departmentId || !preferredDate) {
      return res.status(400).json({ error: "Missing required appointment fields." });
    }

    const appointments = readAppointments();
    const newBooking = {
      id: "AH-" + Date.now().toString().slice(-6),
      fullName: String(fullName).trim(),
      phone: String(phone).trim(),
      email: String(email || "").trim(),
      departmentId: String(departmentId),
      doctorId: String(doctorId || "any"),
      preferredDate: String(preferredDate),
      preferredTime: String(preferredTime || "09:00 AM"),
      message: String(message || "").trim(),
      status: "Pending",
      createdAt: new Date().toISOString().replace("T", " ").substring(0, 16),
    };

    appointments.unshift(newBooking);
    writeJson(APPOINTMENTS_FILE, appointments);

    const subject = `New Appointment Request: ${newBooking.fullName} (${newBooking.id})`;
    const textContent = `ALHAYAT MEDICAL COMPLEX - KHOST\nRef: ${newBooking.id}\nPatient: ${newBooking.fullName}\nPhone: ${newBooking.phone}\nEmail: ${newBooking.email || "N/A"}\nDepartment: ${newBooking.departmentId}\nDoctor: ${newBooking.doctorId}\nDate: ${newBooking.preferredDate} at ${newBooking.preferredTime}\nNotes: ${newBooking.message || "None"}`;
    const htmlContent = `
      <div style="font-family:Segoe UI,Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
        <div style="background:#00204E;color:#fff;padding:20px 24px;border-bottom:4px solid #157A19;">
          <h2 style="margin:0;font-size:20px;letter-spacing:1px;">ALHAYAT MEDICAL COMPLEX</h2>
          <p style="margin:4px 0 0;font-size:12px;color:#cde9ce;">Khost, Afghanistan · New Appointment (${escapeHtml(newBooking.id)})</p>
        </div>
        <div style="padding:24px;background:#fff;">
          <table style="width:100%;border-collapse:collapse;font-size:14px;">
            <tr><td style="padding:8px 0;color:#475569;font-weight:600;">Patient:</td><td style="padding:8px 0;color:#0f172a;">${escapeHtml(newBooking.fullName)}</td></tr>
            <tr><td style="padding:8px 0;color:#475569;font-weight:600;">Phone:</td><td style="padding:8px 0;color:#00204E;font-weight:700;">${escapeHtml(newBooking.phone)}</td></tr>
            <tr><td style="padding:8px 0;color:#475569;font-weight:600;">Email:</td><td style="padding:8px 0;color:#0f172a;">${escapeHtml(newBooking.email || "Not provided")}</td></tr>
            <tr><td style="padding:8px 0;color:#475569;font-weight:600;">Department:</td><td style="padding:8px 0;color:#0f172a;">${escapeHtml(newBooking.departmentId)}</td></tr>
            <tr><td style="padding:8px 0;color:#475569;font-weight:600;">Doctor:</td><td style="padding:8px 0;color:#0f172a;">${escapeHtml(newBooking.doctorId)}</td></tr>
            <tr><td style="padding:8px 0;color:#475569;font-weight:600;">Preferred Slot:</td><td style="padding:8px 0;color:#157A19;font-weight:700;">${escapeHtml(newBooking.preferredDate)} · ${escapeHtml(newBooking.preferredTime)}</td></tr>
          </table>
          <div style="margin-top:16px;padding:12px 16px;background:#f2f5fa;border-left:4px solid #00204E;border-radius:6px;font-size:13px;color:#334155;">
            <strong>Notes:</strong> ${escapeHtml(newBooking.message || "No notes provided")}
          </div>
          <p style="margin-top:20px;font-size:12px;color:#64748b;text-align:center;">
            <a href="https://alhayatmedicalcomplex.com/#admin" style="display:inline-block;background:#00204E;color:#fff;text-decoration:none;padding:10px 20px;border-radius:8px;font-weight:600;">Open Admin Portal</a>
          </p>
        </div>
      </div>`;

    const emailStatus = await sendEmailNotification(subject, textContent, htmlContent);
    res.json({ success: true, booking: newBooking, emailStatus });
  });

  app.put("/api/appointments/:id/status", (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    if (!status) return res.status(400).json({ error: "Missing status." });

    const appointments = readAppointments();
    const idx = appointments.findIndex((a: any) => a.id === id);
    if (idx === -1) return res.status(404).json({ error: "Appointment not found." });

    appointments[idx].status = status;
    writeJson(APPOINTMENTS_FILE, appointments);
    res.json({ success: true, appointment: appointments[idx] });
  });

  app.delete("/api/appointments/:id", (req, res) => {
    const filtered = readAppointments().filter((a: any) => a.id !== req.params.id);
    writeJson(APPOINTMENTS_FILE, filtered);
    res.json({ success: true });
  });

  app.get("/api/messages", (_req, res) => {
    res.json(readMessages());
  });

  app.post("/api/submit-contact", async (req, res) => {
    const { fullName, phone, email, subject, message } = req.body;
    if (!fullName || !phone || !message) {
      return res.status(400).json({ error: "Missing required contact fields." });
    }

    const messages = readMessages();
    const newMsg = {
      id: "MSG-" + Date.now().toString().slice(-6),
      fullName: String(fullName).trim(),
      phone: String(phone).trim(),
      email: String(email || "").trim(),
      subject: String(subject || "General Inquiry").trim(),
      message: String(message).trim(),
      createdAt: new Date().toISOString().replace("T", " ").substring(0, 16),
      status: "Unread",
    };

    messages.unshift(newMsg);
    writeJson(MESSAGES_FILE, messages);

    const emailSubject = `New Contact Message: ${newMsg.fullName} — ${newMsg.subject}`;
    const textContent = `ALHAYAT MEDICAL COMPLEX - KHOST\nFrom: ${newMsg.fullName}\nPhone: ${newMsg.phone}\nEmail: ${newMsg.email || "N/A"}\nSubject: ${newMsg.subject}\n\n${newMsg.message}`;
    const htmlContent = `
      <div style="font-family:Segoe UI,Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
        <div style="background:#157A19;color:#fff;padding:20px 24px;border-bottom:4px solid #00204E;">
          <h2 style="margin:0;font-size:20px;">Alhayat Contact Inquiry</h2>
          <p style="margin:4px 0 0;font-size:12px;color:#e6f4e7;">Near Sarobi Village, Khost · Postal Code: 2559</p>
        </div>
        <div style="padding:24px;background:#fff;font-size:14px;color:#1e293b;">
          <p><strong>Name:</strong> ${escapeHtml(newMsg.fullName)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(newMsg.phone)}</p>
          <p><strong>Email:</strong> ${escapeHtml(newMsg.email || "Not provided")}</p>
          <p><strong>Subject:</strong> ${escapeHtml(newMsg.subject)}</p>
          <div style="margin-top:14px;padding:14px;background:#f2f9f3;border-left:4px solid #157A19;border-radius:6px;white-space:pre-wrap;">${escapeHtml(newMsg.message)}</div>
        </div>
      </div>`;

    const emailStatus = await sendEmailNotification(emailSubject, textContent, htmlContent);
    res.json({ success: true, messageRecord: newMsg, emailStatus });
  });

  app.put("/api/messages/:id/status", (req, res) => {
    const messages = readMessages();
    const idx = messages.findIndex((m: any) => m.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: "Message not found." });

    messages[idx].status = req.body.status;
    writeJson(MESSAGES_FILE, messages);
    res.json({ success: true, messageUpdate: messages[idx] });
  });

  app.delete("/api/messages/:id", (req, res) => {
    const filtered = readMessages().filter((m: any) => m.id !== req.params.id);
    writeJson(MESSAGES_FILE, filtered);
    res.json({ success: true });
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Alhayat Medical Complex server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
