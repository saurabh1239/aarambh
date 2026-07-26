import nodemailer from "nodemailer";

import type { EnquiryRecord } from "@/types";

type EmailConfig = {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  to: string;
  from: string;
};

function clean(value: string | undefined) {
  return value?.trim() ?? "";
}

function getEmailConfig(): EmailConfig | null {
  const user = clean(process.env.SMTP_USER);
  const pass = clean(process.env.SMTP_PASS);
  const to = clean(process.env.ENQUIRY_EMAIL_TO) || user;

  if (!user || !pass || !to) {
    return null;
  }

  const port = Number(process.env.SMTP_PORT ?? 465);

  return {
    host: clean(process.env.SMTP_HOST) || "smtp.gmail.com",
    port,
    secure:
      process.env.SMTP_SECURE === "true" ||
      (!process.env.SMTP_SECURE && port === 465),
    user,
    pass,
    to,
    from: clean(process.env.ENQUIRY_EMAIL_FROM) || `Aarambh Realty <${user}>`
  };
}

function escapeHtml(value: string | undefined) {
  return clean(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function row(label: string, value: string | undefined) {
  if (!clean(value)) return "";

  return `
    <tr>
      <td style="padding:10px 12px;border-bottom:1px solid #e7dfd2;color:#65706b;width:150px;">${escapeHtml(label)}</td>
      <td style="padding:10px 12px;border-bottom:1px solid #e7dfd2;color:#15231f;font-weight:600;">${escapeHtml(value)}</td>
    </tr>
  `;
}

function formatSource(source: EnquiryRecord["source"]) {
  if (source === "property-detail") return "Property detail page";
  if (source === "contact-page") return "Contact page";
  return "Website form";
}

function buildText(enquiry: EnquiryRecord) {
  return [
    "New Aarambh Realty enquiry",
    "",
    `Name: ${enquiry.name}`,
    `Phone: ${enquiry.phone}`,
    enquiry.email ? `Email: ${enquiry.email}` : "",
    enquiry.requirement ? `Requirement: ${enquiry.requirement}` : "",
    enquiry.propertyTitle ? `Property: ${enquiry.propertyTitle}` : "",
    `Source: ${formatSource(enquiry.source)}`,
    `Enquiry ID: ${enquiry.id}`,
    `Created: ${new Date(enquiry.createdAt).toLocaleString("en-IN")}`,
    "",
    enquiry.message ? `Message:\n${enquiry.message}` : ""
  ]
    .filter(Boolean)
    .join("\n");
}

function buildHtml(enquiry: EnquiryRecord) {
  return `
    <div style="margin:0;padding:24px;background:#f6f1e8;font-family:Arial,sans-serif;color:#15231f;">
      <div style="max-width:680px;margin:0 auto;background:#ffffff;border:1px solid #e7dfd2;border-radius:10px;overflow:hidden;">
        <div style="background:#10251f;color:#ffffff;padding:22px 24px;">
          <p style="margin:0 0 6px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#d8bd7a;font-weight:700;">Aarambh Realty</p>
          <h1 style="margin:0;font-size:24px;line-height:1.3;">New property enquiry</h1>
        </div>
        <div style="padding:22px 24px;">
          <table style="width:100%;border-collapse:collapse;background:#fffdf8;border:1px solid #e7dfd2;border-radius:8px;overflow:hidden;">
            ${row("Name", enquiry.name)}
            ${row("Phone", enquiry.phone)}
            ${row("Email", enquiry.email)}
            ${row("Requirement", enquiry.requirement)}
            ${row("Property", enquiry.propertyTitle)}
            ${row("Source", formatSource(enquiry.source))}
            ${row("Enquiry ID", enquiry.id)}
            ${row("Created", new Date(enquiry.createdAt).toLocaleString("en-IN"))}
          </table>
          ${
            enquiry.message
              ? `<div style="margin-top:18px;padding:16px;border-radius:8px;background:#f6f1e8;color:#15231f;line-height:1.6;"><strong>Message</strong><br>${escapeHtml(enquiry.message).replace(/\n/g, "<br>")}</div>`
              : ""
          }
        </div>
      </div>
    </div>
  `;
}

export async function sendEnquiryEmail(enquiry: EnquiryRecord) {
  const config = getEmailConfig();

  if (!config) {
    return { sent: false, reason: "SMTP email is not configured." };
  }

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass
    }
  });

  await transporter.sendMail({
    from: config.from,
    to: config.to,
    replyTo: enquiry.email || undefined,
    subject: `New enquiry from ${enquiry.name} | Aarambh Realty`,
    text: buildText(enquiry),
    html: buildHtml(enquiry)
  });

  return { sent: true };
}
