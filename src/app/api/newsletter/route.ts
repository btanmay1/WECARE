import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validations";
import { sendEmail } from "@/lib/email";
import { getDb } from "@/lib/db";

export type NewsletterResponse =
  | { ok: true }
  | { ok: false; message: string };

/**
 * Captures newsletter email signups and sends a confirmation email (placeholder).
 */
export async function POST(req: Request): Promise<NextResponse<NewsletterResponse>> {
  try {
    const body: unknown = await req.json();
    const parsed = newsletterSchema.safeParse(body);

    if (!parsed.success) {
      const message = parsed.error.issues[0]?.message ?? "Invalid request.";
      return NextResponse.json({ ok: false, message }, { status: 400 });
    }

    const { email } = parsed.data;
    getDb().newsletter.push({ email, createdAt: new Date().toISOString() });

    await sendEmail({
      to: email,
      subject: "WECARE 2027 Newsletter Subscription",
      text: `Thank you for subscribing to WECARE 2027 updates.\n\nWe will contact you with deadlines and schedule notifications.\n\n— WECARE 2027 Secretariat`,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Something went wrong while subscribing." },
      { status: 500 },
    );
  }
}

