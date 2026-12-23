import { getPaid } from "../../../checkout/stripe";

/* The modal asks here before it says "thank you", so the answer comes from
   Stripe and not from the browser. */
export async function GET(request) {
  const id = new URL(request.url).searchParams.get("session_id");
  return Response.json({ paid: Boolean(await getPaid(id)) }, { headers: { "Cache-Control": "no-store" } });
}
