import nodemailer from "nodemailer";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const VALID_CLASSES = {
  "online-aanmavin-araikooval": {
    title: "Aanmavin Araikooval — 21 Days Meditation Challenge (Batch - 1 '2027)",
    category: "Upcoming Online Classes",
    classType: "Online",
  },
  "online-mandukya-upanishad": {
    title: "Mandukya Upanishad (Online Class)",
    category: "Upcoming Online Classes",
    classType: "Online",
  },
  "online-ramayanam-certificate": {
    title: "Margazhi Utsavam — Ramayanam Certificate Class",
    category: "Upcoming Online Classes",
    classType: "Online",
  },
  "ongoing-online-google-meet": {
    title: "Daily & Special Online Classes via Google Meet",
    category: "Ongoing Online Classes",
    classType: "Online",
  },
  "direct-sitharevu-dindigul-mounam": {
    title: "Dhaya Yoga – Aathma Dharisanam (3 Days Mounam / Meditation – Dindigul)",
    category: "Upcoming Direct Classes",
    classType: "Direct",
  },
  "direct-kanchipuram-athmanantha": {
    title: "Dhaya Yoga – Aathmanandha Dhiyanam (Kanchipuram)",
    category: "Upcoming Direct Classes",
    classType: "Direct",
  },
  "direct-karur-athmanantha": {
    title: "Dhaya Yoga – Aathmanandha Dhiyanam (Karur)",
    category: "Upcoming Direct Classes",
    classType: "Direct",
  },
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function validateRegistrationPayload(body) {
  const data = body && typeof body === "object" ? body : {};
  const fieldErrors = {};

  const fullName = typeof data.fullName === "string" ? data.fullName.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const mobile = typeof data.mobile === "string" ? data.mobile.trim() : "";
  const classId = typeof data.classId === "string" ? data.classId.trim() : "";
  const classType = typeof data.classType === "string" ? data.classType.trim() : "";
  const cityLocation =
    typeof data.cityLocation === "string" ? data.cityLocation.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";

  if (!fullName || fullName.length < 2 || fullName.length > 120) {
    fieldErrors.fullName = "Please enter a valid full name.";
  }

  if (!email || !EMAIL_RE.test(email) || email.length > 160) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  const digits = mobile.replace(/[\s\-().+]/g, "");
  if (!mobile || !/^\d{10,15}$/.test(digits)) {
    fieldErrors.mobile = "Please enter a valid mobile number (10 to 15 digits).";
  }

  const classMeta = VALID_CLASSES[classId];
  if (!classMeta) {
    fieldErrors.classId = "Please select a valid class.";
  }

  if (classType !== "Online" && classType !== "Direct") {
    fieldErrors.classType = "Class type must be Online or Direct.";
  }

  if (classType === "Direct" && !cityLocation) {
    fieldErrors.cityLocation = "City / Location is required for Direct classes.";
  }

  if (message.length > 2000) {
    fieldErrors.message = "Message must be under 2000 characters.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { valid: false, fieldErrors };
  }

  return {
    valid: true,
    record: {
      fullName,
      email,
      mobile,
      classId,
      className: classMeta.title,
      classCategory: classMeta.category,
      classType,
      cityLocation: cityLocation || "Not applicable / Not specified",
      message: message || "None",
      submittedAt: new Date().toISOString(),
    },
  };
}

export function buildRegistrationEmail(record) {
  const subject = "New Class Registration – Karunai Neri Valar Foundation";
  const formattedTime = new Date(record.submittedAt).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "medium",
  });

  const text = [
    subject,
    "====================================================",
    `Applicant's Full Name: ${record.fullName}`,
    `Applicant's Email Address: ${record.email}`,
    `Mobile Number: ${record.mobile}`,
    `Selected Class Name: ${record.className}`,
    `Class Category: ${record.classCategory}`,
    `Class Classification: ${record.classType}`,
    `City / Location: ${record.cityLocation}`,
    `Additional Message: ${record.message}`,
    `Submitted At (IST): ${formattedTime} (${record.submittedAt})`,
  ].join("\n");

  const html = `
    <div style="font-family: Arial, sans-serif; color: #1f1812; max-width: 640px; margin: 0 auto; border: 1px solid #e6d5bf; border-radius: 12px; overflow: hidden;">
      <div style="background-color: #d98242; color: #ffffff; padding: 20px 24px;">
        <h2 style="margin: 0; font-size: 20px;">${escapeHtml(subject)}</h2>
      </div>
      <div style="background-color: #faf5ee; padding: 24px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; font-weight: bold; width: 210px;">Applicant's Full Name</td><td style="padding: 8px 0;">${escapeHtml(record.fullName)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Applicant's Email</td><td style="padding: 8px 0;">${escapeHtml(record.email)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Mobile Number</td><td style="padding: 8px 0;">${escapeHtml(record.mobile)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Selected Class Name</td><td style="padding: 8px 0;">${escapeHtml(record.className)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Class Category</td><td style="padding: 8px 0;">${escapeHtml(record.classCategory)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Online / Direct</td><td style="padding: 8px 0;">${escapeHtml(record.classType)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">City / Location</td><td style="padding: 8px 0;">${escapeHtml(record.cityLocation)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Additional Message</td><td style="padding: 8px 0;">${escapeHtml(record.message)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Submission Date &amp; Time</td><td style="padding: 8px 0;">${escapeHtml(formattedTime)} (IST)</td></tr>
        </table>
      </div>
    </div>
  `;

  return { subject, text, html };
}

export async function processRegistration(body) {
  const validation = validateRegistrationPayload(body);
  if (!validation.valid) {
    return {
      status: 400,
      body: {
        success: false,
        error: "Please correct the highlighted fields and try again.",
        fieldErrors: validation.fieldErrors,
      },
    };
  }

  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const smtpSecurity = (process.env.SMTP_SECURITY || "").trim().toUpperCase();
  const smtpSecure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === "true"
      : smtpSecurity === "SSL" || smtpSecurity === "SMTPS" || smtpPort === 465;
  const requireTLS =
    !smtpSecure && (smtpSecurity === "STARTTLS" || smtpPort === 587);
  const smtpUser = (process.env.SMTP_USER || "").trim();
  const rawSmtpPass = process.env.SMTP_PASS || "";
  const smtpPass =
    smtpHost === "smtp.gmail.com" ? rawSmtpPass.replace(/\s+/g, "") : rawSmtpPass;
  const toEmail =
    process.env.REGISTRATION_TO_EMAIL ||
    "karunainerivalarfoundation@gmail.com";

  // Allow unauthenticated SMTP only for explicitly configured local/test relays (e.g. 127.0.0.1)
  const isLocalRelay =
    smtpHost === "127.0.0.1" || smtpHost === "localhost";

  if (!smtpHost || (!isLocalRelay && (!smtpUser || !smtpPass))) {
    return {
      status: 503,
      body: {
        success: false,
        error:
          "Email delivery service is not configured on the server yet (missing SMTP credentials in environment variables). Your registration was not sent—please configure .env or contact the foundation directly.",
      },
    };
  }

  const transporterConfig = {
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    ...(requireTLS ? { requireTLS: true } : {}),
  };
  if (smtpUser && smtpPass) {
    transporterConfig.auth = { user: smtpUser, pass: smtpPass };
  }

  const transporter = nodemailer.createTransport(transporterConfig);
  const emailContent = buildRegistrationEmail(validation.record);

  try {
    await transporter.sendMail({
      from:
        process.env.SMTP_FROM ||
        (smtpUser
          ? `Karunai Neri Valar Foundation <${smtpUser}>`
          : "no-reply@knvf.local"),
      to: toEmail,
      replyTo: validation.record.email,
      subject: emailContent.subject,
      text: emailContent.text,
      html: emailContent.html,
    });

    return {
      status: 200,
      body: {
        success: true,
        message:
          "Registration submitted successfully! Your details have been sent to Karunai Neri Valar Foundation.",
      },
    };
  } catch (err) {
    console.error("Failed to send registration email:", {
      code: err?.code,
      responseCode: err?.responseCode,
      message: err?.message,
    });
    return {
      status: 502,
      body: {
        success: false,
        error:
          "We could not deliver your registration email due to a mail server error. Please try again later or contact the foundation directly.",
      },
    };
  }
}
