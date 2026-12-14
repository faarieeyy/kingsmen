import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/siteConfig";

export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const service = String(body.service || body.siteType || "Site Assessment").trim();
    const area = String(body.area || "").trim();
    const message = String(body.message || "").trim();
    const source = String(body.source || "contact-form").trim();

    if (!name || !phone) {
      return NextResponse.json(
        { ok: false, error: "Name and phone number are required." },
        { status: 400 }
      );
    }

    const cleanPhone = phone.replace(/[^\d+\s-]/g, "");
    if (cleanPhone.replace(/\D/g, "").length < 8) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid phone number." },
        { status: 400 }
      );
    }

    const toEmail = process.env.CONTACT_TO_EMAIL || siteConfig.email;
    const subject = `New Kingsmen Lead (${source}): ${name} - ${service}`;
    const textBody = [
      `New enquiry received from ${siteConfig.shortName} website`,
      `Source: ${source}`,
      `Name: ${name}`,
      `Phone: ${cleanPhone}`,
      `Service / Site Type: ${service}`,
      area ? `Area / Location: ${area}` : null,
      message ? `Message: ${message}` : null,
      `Submitted at: ${new Date().toISOString()}`,
    ]
      .filter(Boolean)
      .join("\n");

    const deliveries = [];

    // 1. Resend email delivery (recommended)
    if (process.env.RESEND_API_KEY) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "Kingsmen Website <onboarding@resend.dev>",
          to: [toEmail],
          subject,
          text: textBody,
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        console.error("Resend delivery failed:", errText);
        return NextResponse.json(
          { ok: false, error: "Unable to send email notification right now. Please call or WhatsApp us." },
          { status: 502 }
        );
      }
      deliveries.push("resend");
    }

    // 2. Web3Forms fallback/secondary delivery
    if (process.env.WEB3FORMS_ACCESS_KEY) {
      const w3fRes = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: process.env.WEB3FORMS_ACCESS_KEY,
          subject,
          name,
          phone: cleanPhone,
          service,
          area,
          message,
          source,
        }),
      });
      if (w3fRes.ok) {
        deliveries.push("web3forms");
      } else {
        console.error("Web3Forms delivery failed:", await w3fRes.text());
      }
    }

    // 3. Optional Webhook (e.g., WhatsApp Business API / Make / Zapier / n8n / CRM)
    if (process.env.CONTACT_WEBHOOK_URL) {
      const whRes = await fetch(process.env.CONTACT_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone: cleanPhone,
          service,
          area,
          message,
          source,
          submittedAt: new Date().toISOString(),
        }),
      });
      if (whRes.ok) {
        deliveries.push("webhook");
      } else {
        console.error("Webhook delivery failed:", await whRes.text());
      }
    }

    // Log on server so even before API keys are added, submissions are visible in Vercel Runtime Logs
    console.info("[KINGSMEN_LEAD]", {
      name,
      phone: cleanPhone,
      service,
      area,
      source,
      deliveries,
    });

    const whatsappText = encodeURIComponent(
      `Hello Kingsmen, I just submitted an enquiry.\nName: ${name}\nPhone: ${cleanPhone}\nRequirement: ${service}${area ? `\nArea: ${area}` : ""}`
    );

    return NextResponse.json({
      ok: true,
      deliveredVia: deliveries,
      whatsappUrl: `https://wa.me/${siteConfig.whatsappNumber}?text=${whatsappText}`,
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { ok: false, error: "Invalid request. Please try again." },
      { status: 400 }
    );
  }
}
