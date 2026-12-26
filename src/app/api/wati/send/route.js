import { watiApiUrl } from "../../../lib/site-config";

export async function POST(req) {
  try {
    const token = process.env.WATI_API_TOKEN;
    const secret = process.env.WATI_API_SECRET;
    if (!token || !secret) {
      return Response.json({ success: false, error: "WhatsApp notifications are not configured." }, { status: 503 });
    }

    if (req.headers.get("x-wati-secret") !== secret) {
      return Response.json({ success: false, error: "Forbidden" }, { status: 403 });
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return Response.json({ success: false, error: "Invalid request." }, { status: 400 });
    }

    const phone = typeof body.phone === "string" ? body.phone.replace(/[^\d+]/g, "").slice(0, 20) : "";
    const name = typeof body.name === "string" ? body.name.replace(/[<>]/g, "").trim().slice(0, 100) : "";
    const total = typeof body.total === "number" && Number.isFinite(body.total) ? body.total : null;

    if (!/^\+?[1-9]\d{7,14}$/.test(phone) || !name || total === null) {
      return Response.json({ success: false, error: "Invalid notification details." }, { status: 400 });
    }

    const response = await fetch(
      watiApiUrl,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          whatsappNumber: phone,
          template_name: "quotation_alert",
          broadcast_name: "lead_notification",
          parameters: [
            { name: "1", value: name },
            { name: "2", value: `Your quotation is ready. £${total}` },
          ],
        }),
        cache: "no-store",
      },
    );

    if (!response.ok) {
      return Response.json({ success: false, error: "WhatsApp provider rejected the request." }, { status: 502 });
    }

    return Response.json({ success: true });
  } catch {
    return Response.json({ success: false, error: "Unable to send WhatsApp notification." }, { status: 500 });
  }
}
