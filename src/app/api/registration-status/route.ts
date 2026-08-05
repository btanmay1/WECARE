import { NextResponse } from "next/server";
import { importantDatesData } from "@/data/important-dates";

export type RegistrationWindow =
  | "early_bird"
  | "regular"
  | "closed";

export type RegistrationStatusResponse = {
  status: RegistrationWindow;
  message: string;
};

function parseISODate(rawDate: string): Date {
  // rawDate is expected to be `YYYY-MM-DD` from src/data/important-dates.ts
  return new Date(`${rawDate}T00:00:00Z`);
}

/**
 * Returns whether the early-bird or regular registration window is active.
 */
export async function GET(): Promise<
  NextResponse<RegistrationStatusResponse>
> {
  const earlyBird = importantDatesData.find(
    (d) => d.title === "Early-Bird Registration Deadline",
  );
  const regularClose = importantDatesData.find(
    (d) => d.title === "Regular Registration Closes",
  );

  // Defensive fallback if data is missing.
  if (!earlyBird || !regularClose) {
    return NextResponse.json({
      status: "closed",
      message: "Registration window information is not configured yet.",
    });
  }

  const now = new Date();
  const earlyBirdDate = parseISODate(earlyBird.rawDate);
  const regularCloseDate = parseISODate(regularClose.rawDate);

  if (now <= regularCloseDate) {
    if (now <= earlyBirdDate) {
      return NextResponse.json({
        status: "early_bird",
        message: "Early-bird registration is currently open.",
      });
    }

    return NextResponse.json({
      status: "regular",
      message: "Regular registration is currently open.",
    });
  }

  return NextResponse.json({
    status: "closed",
    message: "Registration is closed.",
  });
}

