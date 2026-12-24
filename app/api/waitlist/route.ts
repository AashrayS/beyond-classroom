import { waitlistSchema } from "@/lib/schema";

/**
 * Receives waitlist sign-ups and forwards them to a Google Apps Script web app,
 * which appends a row to the Google Sheet. See scripts/apps-script.gs.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  // Spam trap filled in: pretend it worked, store nothing, but leave a line in the logs.
  if (body && typeof body === "object" && "trap" in body && (body as { trap?: string }).trap) {
    console.warn("Waitlist: entry dropped by the spam trap");
    return Response.json({ ok: true });
  }

  const parsed = waitlistSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ ok: false, error: "Invalid data" }, { status: 422 });
  }

  const url = process.env.GSHEET_WEBHOOK_URL;
  if (!url) {
    console.error("GSHEET_WEBHOOK_URL is not set; sign-up not saved:", parsed.data.email);
    return Response.json({ ok: false, error: "Not configured" }, { status: 503 });
  }

  const { trap: _trap, ...row } = parsed.data;
  void _trap;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...row, secret: process.env.GSHEET_SECRET ?? "", submittedAt: new Date().toISOString() }),
      redirect: "follow",
    });
    const out = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    if (!res.ok || !out?.ok) throw new Error(`Sheet responded ${res.status}`);
    return Response.json({ ok: true });
  } catch (e) {
    console.error("Waitlist forward failed:", e);
    return Response.json({ ok: false, error: "Could not save" }, { status: 502 });
  }
}
