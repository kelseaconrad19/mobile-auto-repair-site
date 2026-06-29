import { contactEmail } from "@/lib/site-content";
import { serviceAreas, serviceCategories } from "@/lib/site-content";
import type { QuoteFormValues } from "@/lib/validation";

const resendApiUrl = "https://api.resend.com/emails";

type QuoteNotificationInput = {
  quoteRequestId: string;
  values: QuoteFormValues;
  adminSummary: string;
  riskFlags: string[];
  photoCount: number;
};

function requiredEnv(name: string) {
  const value = process.env[name];
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function formatList(items: string[]) {
  return items.length ? items.join(", ") : "None";
}

function escapeHtml(value: string | number | boolean | undefined | null) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function displayValue(value: string | number | boolean | undefined | null) {
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (value === undefined || value === null || value === "") return "Not provided";
  const text = String(value);
  if (!text.includes("_")) return text;

  return text.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function getServiceName(slug: string) {
  return serviceCategories.find((service) => service.slug === slug)?.name ?? displayValue(slug);
}

function getServiceAreaLabel(city: string) {
  const area = serviceAreas.find((serviceArea) => serviceArea.city === city);
  return area ? `${area.city} (${area.label})` : displayValue(city);
}

function buildAdminUrl(quoteRequestId: string) {
  const siteUrl = requiredEnv("NEXT_PUBLIC_SITE_URL");
  if (!siteUrl) return undefined;

  try {
    const url = new URL(`/admin/requests/${quoteRequestId}`, siteUrl);
    return url.toString();
  } catch {
    return undefined;
  }
}

function buildQuoteNotificationText({ quoteRequestId, values, adminSummary, riskFlags, photoCount }: QuoteNotificationInput) {
  return [
    "New quote request received.",
    "",
    `Request ID: ${quoteRequestId}`,
    `Name: ${values.name}`,
    `Phone: ${values.phone}`,
    `Email: ${values.email || "Not provided"}`,
    `Vehicle: ${values.vehicleYear} ${values.make} ${values.model}`,
    `Mileage: ${values.mileage}`,
    `City: ${values.city || "Not provided"}`,
    `Service address: ${values.serviceAddress || "Not provided"}`,
    `Service needed: ${getServiceName(values.serviceNeeded)}`,
    `Urgency: ${values.urgency}`,
    `Preferred windows: ${values.preferredWindows || "Not provided"}`,
    `Runs/drives: ${values.runsDrives || "Not provided"}`,
    `Location type: ${values.locationType || "Not provided"}`,
    `Permission to work: ${values.permissionToWork || "Not provided"}`,
    `Flat safe surface: ${values.flatSafeSurface || "Not provided"}`,
    `Enough space: ${values.enoughSpace || "Not provided"}`,
    `Parts already purchased: ${values.partsAlreadyPurchased ? "Yes" : "No"}`,
    `Photos uploaded: ${photoCount}`,
    "",
    "Symptoms:",
    values.symptoms || "Not provided",
    "",
    "Warning lights:",
    formatList(values.warningLights),
    "",
    "Risk flags:",
    formatList(riskFlags),
    "",
    "Admin summary:",
    adminSummary
  ].join("\n");
}

function detailRow(label: string, value: string | number | boolean | undefined | null) {
  return `
    <tr>
      <td style="padding: 10px 12px; color: #5f7182; font-size: 13px; border-bottom: 1px solid #e8edf2; width: 38%;">${escapeHtml(label)}</td>
      <td style="padding: 10px 12px; color: #17324d; font-size: 14px; font-weight: 700; border-bottom: 1px solid #e8edf2;">${escapeHtml(displayValue(value))}</td>
    </tr>
  `;
}

function section(title: string, rows: string) {
  return `
    <div style="margin-top: 18px; border: 1px solid #e3e8ee; border-radius: 12px; overflow: hidden; background: #ffffff;">
      <div style="padding: 12px 16px; background: #f4f7fa; border-bottom: 1px solid #e3e8ee;">
        <h2 style="margin: 0; color: #17324d; font-size: 16px; line-height: 22px;">${escapeHtml(title)}</h2>
      </div>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse: collapse;">
        ${rows}
      </table>
    </div>
  `;
}

function paragraphBlock(title: string, body: string | undefined) {
  return `
    <div style="margin-top: 18px; border: 1px solid #e3e8ee; border-radius: 12px; overflow: hidden; background: #ffffff;">
      <div style="padding: 12px 16px; background: #f4f7fa; border-bottom: 1px solid #e3e8ee;">
        <h2 style="margin: 0; color: #17324d; font-size: 16px; line-height: 22px;">${escapeHtml(title)}</h2>
      </div>
      <div style="padding: 14px 16px; color: #34495e; font-size: 14px; line-height: 22px; white-space: pre-wrap;">${escapeHtml(body || "Not provided")}</div>
    </div>
  `;
}

function buildQuoteNotificationHtml(input: QuoteNotificationInput) {
  const { quoteRequestId, values, adminSummary, riskFlags, photoCount } = input;
  const adminUrl = buildAdminUrl(quoteRequestId);
  const vehicle = `${values.vehicleYear} ${values.make} ${values.model}`;
  const riskFlagText = formatList(riskFlags);

  return `
    <!doctype html>
    <html>
      <body style="margin: 0; padding: 0; background: #eef2f5; font-family: Arial, Helvetica, sans-serif;">
        <div style="display: none; max-height: 0; overflow: hidden; opacity: 0;">
          New quote request from ${escapeHtml(values.name)} for ${escapeHtml(vehicle)}.
        </div>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background: #eef2f5; padding: 24px 12px;">
          <tr>
            <td align="center">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 720px; border-collapse: collapse;">
                <tr>
                  <td style="border-radius: 16px 16px 0 0; background: #17324d; padding: 24px 28px;">
                    <p style="margin: 0 0 8px; color: #e67e22; font-size: 13px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase;">New Quote Request</p>
                    <h1 style="margin: 0; color: #ffffff; font-size: 28px; line-height: 34px;">${escapeHtml(values.name)}</h1>
                    <p style="margin: 10px 0 0; color: #d8e1e8; font-size: 16px; line-height: 24px;">${escapeHtml(vehicle)} • ${escapeHtml(getServiceName(values.serviceNeeded))}</p>
                  </td>
                </tr>
                <tr>
                  <td style="background: #ffffff; padding: 22px 28px 28px; border-radius: 0 0 16px 16px;">
                    <div style="padding: 14px 16px; border-radius: 12px; background: #fff7ef; border: 1px solid #f3d2b5;">
                      <p style="margin: 0; color: #17324d; font-size: 14px; line-height: 22px;"><strong>Request ID:</strong> ${escapeHtml(quoteRequestId)}</p>
                      <p style="margin: 6px 0 0; color: #17324d; font-size: 14px; line-height: 22px;"><strong>Risk flags:</strong> ${escapeHtml(riskFlagText)}</p>
                      ${
                        adminUrl
                          ? `<p style="margin: 14px 0 0;"><a href="${escapeHtml(adminUrl)}" style="display: inline-block; border-radius: 8px; background: #e67e22; color: #ffffff; padding: 10px 14px; font-size: 14px; font-weight: 700; text-decoration: none;">Open request in admin</a></p>`
                          : ""
                      }
                    </div>

                    ${section(
                      "Customer",
                      [
                        detailRow("Name", values.name),
                        detailRow("Phone", values.phone),
                        detailRow("Email", values.email),
                        detailRow("Consent to contact", values.consentToContact)
                      ].join("")
                    )}

                    ${section(
                      "Vehicle",
                      [
                        detailRow("Vehicle", vehicle),
                        detailRow("Engine size", values.engineSize),
                        detailRow("Mileage", values.mileage),
                        detailRow("VIN", values.vin),
                        detailRow("Runs and drives", values.runsDrives)
                      ].join("")
                    )}

                    ${section(
                      "Location",
                      [
                        detailRow("City / area", getServiceAreaLabel(values.city)),
                        detailRow("Service address", values.serviceAddress),
                        detailRow("Location type", values.locationType),
                        detailRow("Permission to work", values.permissionToWork),
                        detailRow("Flat, safe surface", values.flatSafeSurface),
                        detailRow("Enough room", values.enoughSpace)
                      ].join("")
                    )}

                    ${section(
                      "Service Request",
                      [
                        detailRow("Service needed", getServiceName(values.serviceNeeded)),
                        detailRow("Urgency", values.urgency),
                        detailRow("Preferred windows", values.preferredWindows),
                        detailRow("Warning lights", formatList(values.warningLights)),
                        detailRow("Parts already purchased", values.partsAlreadyPurchased),
                        detailRow("Customer parts details", values.customerPartsDetails),
                        detailRow("Photos uploaded", photoCount)
                      ].join("")
                    )}

                    ${paragraphBlock("Symptoms / Notes", values.symptoms)}
                    ${paragraphBlock("Recent Repairs", values.recentRepairs)}
                    ${paragraphBlock("Admin Summary", adminSummary)}

                    <p style="margin: 22px 0 0; color: #6b7d8d; font-size: 12px; line-height: 18px;">
                      This notification was sent by Dino's Mobile Auto Repair website. The Supabase admin dashboard remains the source of truth for the full request and uploaded photos.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;
}

export async function sendQuoteNotification(input: QuoteNotificationInput) {
  const apiKey = requiredEnv("RESEND_API_KEY");
  const from = requiredEnv("QUOTE_NOTIFICATION_FROM") ?? "Dino's Mobile Auto Repair <onboarding@resend.dev>";
  const to = requiredEnv("QUOTE_NOTIFICATION_TO") ?? contactEmail;

  if (!apiKey) {
    console.warn("Skipping quote notification email because RESEND_API_KEY is not configured.");
    return;
  }

  const response = await fetch(resendApiUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from,
      to,
      reply_to: input.values.email || undefined,
      subject: `New quote request from ${input.values.name}`,
      html: buildQuoteNotificationHtml(input),
      text: buildQuoteNotificationText(input)
    })
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`Resend email failed with ${response.status}: ${errorBody}`);
  }
}
