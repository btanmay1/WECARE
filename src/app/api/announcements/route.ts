import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export type AnnouncementResponse = {
  /** Text displayed inside the announcement banner. */
  text: string;
};

/**
 * Serves the announcement banner content.
 * Contract: returns `{ text }`.
 */
export async function GET(): Promise<NextResponse<AnnouncementResponse>> {
  const announcementsDir = path.join(process.cwd(), "content", "announcements");
  const latestPath = path.join(announcementsDir, "latest.json");

  try {
    const raw = await fs.readFile(latestPath, "utf8");
    const parsed: unknown = JSON.parse(raw);

    if (
      typeof parsed === "object" &&
      parsed !== null &&
      "text" in parsed &&
      typeof (parsed as { text?: unknown }).text === "string"
    ) {
      return NextResponse.json({ text: (parsed as { text: string }).text });
    }
  } catch {
    // Fall through to fallback below.
  }

  return NextResponse.json({
    text: "TODO: Add live announcement content (content/announcements/latest.json).",
  });
}

