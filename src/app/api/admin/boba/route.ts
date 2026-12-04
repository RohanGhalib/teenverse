import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { supabase } from "@/lib/supabase";
import { sendBobaConfirmationEmail } from "@/lib/email";

const BOBA_EVENT_SLUG = "boba-drops-2026";

export async function GET(req: NextRequest) {
  try {
    const authenticated = await isAdminAuthenticated(req);
    if (!authenticated) {
      return NextResponse.json(
        { error: "Unauthorized access. Admin authentication required." },
        { status: 401 }
      );
    }

    const { data: eventRow } = await supabase
      .from("events")
      .select("id")
      .eq("slug", BOBA_EVENT_SLUG)
      .maybeSingle();

    if (!eventRow?.id) {
      return NextResponse.json({
        success: true,
        registrations: [],
      });
    }

    const { data: registrations, error } = await supabase
      .from("event_registrations")
      .select("*")
      .eq("event_id", eventRow.id)
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json(
        {
          error: "Failed to fetch Boba workshop registrations.",
          details: error.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      registrations: registrations || [],
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      {
        error: "Internal server error fetching Boba registrations.",
        details: message,
      },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const authenticated = await isAdminAuthenticated(req);
    if (!authenticated) {
      return NextResponse.json(
        { error: "Unauthorized access. Admin authentication required." },
        { status: 401 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const { id, check_in_status } = body;

    if (!id || typeof check_in_status !== "boolean") {
      return NextResponse.json(
        { error: "Registration id and boolean check_in_status are required." },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("event_registrations")
      .update({
        check_in_status,
        checked_in_at: check_in_status ? new Date().toISOString() : null,
      })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { error: "Failed to update check-in status.", details: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      registration: data,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      { error: "Internal server error updating check-in.", details: message },
      { status: 500 }
    );
  }
}

/**
 * POST /api/admin/boba — Send / Resend personalized Boba Drops Entry Ticket email(s)
 */
export async function POST(req: NextRequest) {
  try {
    const authenticated = await isAdminAuthenticated(req);
    if (!authenticated) {
      return NextResponse.json(
        { error: "Unauthorized access. Admin authentication required." },
        { status: 401 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const { id, sendAll } = body;

    const { data: eventRow } = await supabase
      .from("events")
      .select("id")
      .eq("slug", BOBA_EVENT_SLUG)
      .maybeSingle();

    if (!eventRow?.id) {
      return NextResponse.json(
        { error: "No Boba Drops event found yet." },
        { status: 404 }
      );
    }

    let query = supabase
      .from("event_registrations")
      .select("*")
      .eq("event_id", eventRow.id);

    if (!sendAll) {
      if (!id) {
        return NextResponse.json(
          { error: "Provide registration id or sendAll: true." },
          { status: 400 }
        );
      }
      query = query.eq("id", id);
    }

    const { data: rows, error } = await query;
    if (error || !rows || rows.length === 0) {
      return NextResponse.json(
        { error: "No matching registrations found to send tickets." },
        { status: 404 }
      );
    }

    let sentCount = 0;
    for (const reg of rows) {
      const m = reg.metadata || {};
      if (!m.email) continue;
      const res = await sendBobaConfirmationEmail({
        toEmail: m.email,
        fullName: m.full_name || "Teen Builder",
        age: Number(m.age || 16),
        registrationRef: reg.registration_ref,
        accountId: "TV-MEMBER",
        instituteName: m.institute_name || reg.team_name || "Bahawalpur",
        educationLevel: m.education_level,
      });
      if (res.success) sentCount++;
    }

    return NextResponse.json({
      success: true,
      sentCount,
      total: rows.length,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      { error: "Failed to dispatch Boba ticket emails.", details: message },
      { status: 500 }
    );
  }
}
