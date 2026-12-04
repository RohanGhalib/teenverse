import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { supabase } from "@/lib/supabase";
import { sendBobaConfirmationEmail } from "@/lib/email";
import {
  flushPendingBobaEmails,
  ROLE_TICKET_SENT,
} from "@/lib/bobaQueue";

const CHECKIN_ROLE_FLAG = "boba_checked_in";

export async function GET(req: NextRequest) {
  try {
    const authenticated = await isAdminAuthenticated(req);
    if (!authenticated) {
      return NextResponse.json(
        { error: "Unauthorized access. Admin authentication required." },
        { status: 401 }
      );
    }

    // Query Boba registrations directly by registration_ref prefix (independent of events table RLS)
    const { data: registrations, error } = await supabase
      .from("event_registrations")
      .select("*")
      .ilike("registration_ref", "BOBA-%")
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

    // Join teenverse_users so check_in_status also reflects roles fallback
    const userIds = Array.from(
      new Set((registrations || []).map((r) => r.user_id).filter(Boolean))
    );
    const userMap = new Map<string, { account_id?: string; roles?: string[] }>();

    if (userIds.length > 0) {
      const { data: users } = await supabase
        .from("teenverse_users")
        .select("id, account_id, roles")
        .in("id", userIds);
      (users || []).forEach((u) => {
        userMap.set(u.id, u);
      });
    }

    const enriched = (registrations || []).map((reg) => {
      const linkedUser = reg.user_id ? userMap.get(reg.user_id) : undefined;
      const roles = Array.isArray(linkedUser?.roles) ? linkedUser!.roles! : [];
      const roleCheckedIn = roles.includes(CHECKIN_ROLE_FLAG);
      const ticketEmailSent =
        reg.metadata?.ticket_email_sent !== false ||
        roles.includes(ROLE_TICKET_SENT);
      return {
        ...reg,
        check_in_status: Boolean(reg.check_in_status || roleCheckedIn),
        ticket_email_sent: ticketEmailSent,
        account_id:
          linkedUser?.account_id || reg.metadata?.account_id || "TV-MEMBER",
      };
    });

    return NextResponse.json({
      success: true,
      registrations: enriched,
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

    // Fetch registration row first so we have user_id & email fallback
    const { data: regRow, error: fetchErr } = await supabase
      .from("event_registrations")
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (fetchErr || !regRow) {
      return NextResponse.json(
        { error: "Registration record not found." },
        { status: 404 }
      );
    }

    // 1. Attempt direct update on event_registrations
    const { data: updatedRows } = await supabase
      .from("event_registrations")
      .update({
        check_in_status,
        checked_in_at: check_in_status ? new Date().toISOString() : null,
      })
      .eq("id", id)
      .select();

    // 2. Also persist check-in flag in teenverse_users.roles (which has public UPDATE policy)
    if (regRow.user_id) {
      const { data: userRow } = await supabase
        .from("teenverse_users")
        .select("id, roles")
        .eq("id", regRow.user_id)
        .maybeSingle();

      if (userRow?.id) {
        const existingRoles: string[] = Array.isArray(userRow.roles)
          ? userRow.roles
          : ["teen_member"];
        const nextRoles = check_in_status
          ? Array.from(new Set([...existingRoles, CHECKIN_ROLE_FLAG]))
          : existingRoles.filter((r) => r !== CHECKIN_ROLE_FLAG);

        await supabase
          .from("teenverse_users")
          .update({ roles: nextRoles })
          .eq("id", userRow.id);
      }
    }

    return NextResponse.json({
      success: true,
      registration:
        updatedRows && updatedRows[0]
          ? updatedRows[0]
          : { ...regRow, check_in_status },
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
    const { id, sendAll, flushPending } = body;

    if (flushPending) {
      const result = await flushPendingBobaEmails();
      return NextResponse.json({
        success: true,
        sentCount: result.ticketsSent,
        adminAlertsSent: result.adminAlertsSent,
        pendingFound: result.pendingFound,
        stoppedOnRateLimit: result.stoppedOnRateLimit,
      });
    }

    let query = supabase
      .from("event_registrations")
      .select("*")
      .ilike("registration_ref", "BOBA-%");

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

    const userIds = Array.from(
      new Set(rows.map((r) => r.user_id).filter(Boolean))
    );
    const accountMap = new Map<string, string>();
    if (userIds.length > 0) {
      const { data: users } = await supabase
        .from("teenverse_users")
        .select("id, account_id")
        .in("id", userIds);
      (users || []).forEach((u) => {
        if (u.account_id) accountMap.set(u.id, u.account_id);
      });
    }

    let sentCount = 0;
    for (const reg of rows) {
      const m = reg.metadata || {};
      if (!m.email) continue;
      const acctId =
        (reg.user_id ? accountMap.get(reg.user_id) : undefined) ||
        m.account_id ||
        "TV-MEMBER";

      const res = await sendBobaConfirmationEmail({
        toEmail: m.email,
        fullName: m.full_name || "Teen Builder",
        age: Number(m.age || 16),
        registrationRef: reg.registration_ref,
        accountId: acctId,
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
