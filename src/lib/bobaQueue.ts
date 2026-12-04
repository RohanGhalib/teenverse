import { supabase } from "@/lib/supabase";
import {
  sendBobaConfirmationEmail,
  sendBobaAdminNotificationEmail,
} from "@/lib/email";

export const ROLE_TICKET_SENT = "boba_ticket_sent";
export const ROLE_ADMIN_ALERT_SENT = "boba_admin_alert_sent";

export interface FlushResult {
  checked: number;
  pendingFound: number;
  ticketsSent: number;
  adminAlertsSent: number;
  stoppedOnRateLimit: boolean;
}

/**
 * Finds all Boba Drops registrations whose ticket email or admin alert
 * has not been delivered yet (e.g. queued during Resend daily quota limit)
 * and sends them cleanly without duplicating already-sent tickets.
 */
export async function flushPendingBobaEmails(): Promise<FlushResult> {
  const { data: rows, error } = await supabase
    .from("event_registrations")
    .select("*")
    .ilike("registration_ref", "BOBA-%")
    .order("created_at", { ascending: true });

  if (error || !rows || rows.length === 0) {
    return {
      checked: 0,
      pendingFound: 0,
      ticketsSent: 0,
      adminAlertsSent: 0,
      stoppedOnRateLimit: false,
    };
  }

  const userIds = Array.from(
    new Set(rows.map((r) => r.user_id).filter(Boolean))
  );
  const userMap = new Map<string, { id: string; account_id?: string; roles?: string[] }>();

  if (userIds.length > 0) {
    const { data: users } = await supabase
      .from("teenverse_users")
      .select("id, account_id, roles")
      .in("id", userIds);
    (users || []).forEach((u) => userMap.set(u.id, u));
  }

  let pendingFound = 0;
  let ticketsSent = 0;
  let adminAlertsSent = 0;
  let stoppedOnRateLimit = false;

  for (let i = 0; i < rows.length; i++) {
    const reg = rows[i];
    const m = reg.metadata || {};
    if (!m.email) continue;

    const linkedUser = reg.user_id ? userMap.get(reg.user_id) : undefined;
    const roles: string[] = Array.isArray(linkedUser?.roles)
      ? linkedUser!.roles!
      : [];

    // Backward-compatible: legacy rows without `ticket_email_sent` key are treated as already sent
    const ticketAlreadySent =
      m.ticket_email_sent !== false || roles.includes(ROLE_TICKET_SENT);
    const adminAlertAlreadySent =
      m.admin_alert_sent !== false || roles.includes(ROLE_ADMIN_ALERT_SENT);

    if (ticketAlreadySent && adminAlertAlreadySent) {
      continue;
    }

    pendingFound++;
    const accountId =
      linkedUser?.account_id || m.account_id || "TV-MEMBER";

    let newTicketSent = ticketAlreadySent;
    let newAdminAlertSent = adminAlertAlreadySent;

    if (!ticketAlreadySent) {
      const res = await sendBobaConfirmationEmail({
        toEmail: m.email,
        fullName: m.full_name || "Teen Builder",
        age: Number(m.age || 16),
        registrationRef: reg.registration_ref,
        accountId,
        instituteName: m.institute_name || reg.team_name || "Bahawalpur",
        educationLevel: m.education_level,
      });

      if (res.success) {
        newTicketSent = true;
        ticketsSent++;
      } else if (res.isRateLimit) {
        stoppedOnRateLimit = true;
        break;
      }
    }

    if (!adminAlertAlreadySent) {
      const alertRes = await sendBobaAdminNotificationEmail({
        fullName: m.full_name || "Teen Builder",
        email: m.email,
        phone: m.phone || "",
        age: Number(m.age || 16),
        instituteName: m.institute_name || reg.team_name || "Bahawalpur",
        educationLevel: m.education_level || "",
        city: m.city || "Bahawalpur",
        githubHandle: m.github_handle || "",
        notes: m.notes || "",
        registrationRef: reg.registration_ref,
        accountId,
        totalSignups: rows.length,
        alreadyRegistered: false,
      });

      if (alertRes.success) {
        newAdminAlertSent = true;
        adminAlertsSent++;
      } else if (alertRes.isRateLimit) {
        stoppedOnRateLimit = true;
        // Persist ticket progress before breaking
        await persistDeliveryFlags(reg, linkedUser, newTicketSent, newAdminAlertSent);
        break;
      }
    }

    await persistDeliveryFlags(reg, linkedUser, newTicketSent, newAdminAlertSent);
  }

  return {
    checked: rows.length,
    pendingFound,
    ticketsSent,
    adminAlertsSent,
    stoppedOnRateLimit,
  };
}

async function persistDeliveryFlags(
  reg: { id: string; user_id?: string | null; metadata?: Record<string, unknown> },
  linkedUser: { id: string; roles?: string[] } | undefined,
  ticketSent: boolean,
  adminAlertSent: boolean
) {
  // 1. Update teenverse_users.roles (guaranteed UPDATE RLS policy)
  if (linkedUser?.id) {
    const currentRoles = Array.isArray(linkedUser.roles)
      ? [...linkedUser.roles]
      : ["teen_member", "boba_attendee"];
    if (ticketSent && !currentRoles.includes(ROLE_TICKET_SENT)) {
      currentRoles.push(ROLE_TICKET_SENT);
    }
    if (adminAlertSent && !currentRoles.includes(ROLE_ADMIN_ALERT_SENT)) {
      currentRoles.push(ROLE_ADMIN_ALERT_SENT);
    }
    linkedUser.roles = currentRoles;
    await supabase
      .from("teenverse_users")
      .update({ roles: currentRoles })
      .eq("id", linkedUser.id);
  }

  // 2. Also update event_registrations.metadata (succeeds when UPDATE RLS or service role is present)
  await supabase
    .from("event_registrations")
    .update({
      metadata: {
        ...(reg.metadata || {}),
        ticket_email_sent: ticketSent,
        admin_alert_sent: adminAlertSent,
        ticket_flushed_at: new Date().toISOString(),
      },
    })
    .eq("id", reg.id);
}
