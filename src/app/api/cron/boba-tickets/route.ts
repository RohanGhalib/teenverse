import { NextRequest, NextResponse } from "next/server";
import { flushPendingBobaEmails } from "@/lib/bobaQueue";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    // Allow Vercel Cron (or authenticated cron secret if configured)
    const cronSecret = process.env.CRON_SECRET;
    if (cronSecret) {
      const authHeader = req.headers.get("authorization");
      if (authHeader !== `Bearer ${cronSecret}`) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
    }

    const result = await flushPendingBobaEmails();
    return NextResponse.json({
      success: true,
      ranAt: new Date().toISOString(),
      ...result,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      { error: "Cron flush failed", details: message },
      { status: 500 }
    );
  }
}
