import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations";
import { sendEmail } from "@/lib/email";
import { getDb } from "@/lib/db";
import { siteConfig } from "@/config/site";

export type ContactResponse =
  | { ok: true }
  | { ok: false; message: string };

/**
 * Handles contact form submissions.
 */
export async function POST(req: Request): Promise<NextResponse<ContactResponse>> {
  try {
    const body: unknown = await req.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      const message = parsed.error.issues[0]?.message ?? "Invalid request.";
      return NextResponse.json({ ok: false, message }, { status: 400 });
    }

    const { name, email, subject, message } = parsed.data;

    getDb().contacts.push({ email, createdAt: new Date().toISOString() });

    await sendEmail({
      to: siteConfig.conference.contactEmail,
      subject: `WECARE 2027 Contact: ${subject}`,
      text: `From: ${name} <${email}>\n\nMessage:\n${message}\n\n— WECARE 2027 Secretariat`,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Something went wrong while sending your message." },
      { status: 500 },
    );
  }
}

