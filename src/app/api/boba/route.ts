import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import {
  sendBobaConfirmationEmail,
  sendBobaAdminNotificationEmail,
} from "@/lib/email";
import {
  ROLE_TICKET_SENT,
  ROLE_ADMIN_ALERT_SENT,
} from "@/lib/bobaQueue";

const BOBA_EVENT_SLUG = "boba-drops-2026";

async function getOptionalBobaEventId(): Promise<string | null> {
  const { data: existing } = await supabase
    .from("events")
    .select("id")
    .eq("slug", BOBA_EVENT_SLUG)
    .maybeSingle();

  return existing?.id || null;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      fullName,
      email,
      phone,
      age,
      instituteName,
      educationLevel,
      city,
      laptopConfirmed,
      githubHandle,
      notes,
      confirmTeen,
      websiteUrl, // Honeypot field
    } = body;

    // 0. Honeypot spam check (silently accept without writing)
    if (websiteUrl && String(websiteUrl).trim().length > 0) {
      return NextResponse.json({
        success: true,
        registrationRef: "BOBA-00000",
        accountId: "TV-2026-000000",
        emailSent: false,
      });
    }

    // 1. Validate required fields
    const cleanName = String(fullName || "").trim();
    const cleanEmail = String(email || "").toLowerCase().trim();
    const cleanPhone = String(phone || "").trim();
    const cleanInstitute = String(instituteName || "").trim();
    const cleanGrade = String(educationLevel || "Matriculation (Class 9 / 10)");
    const cleanCity = String(city || "Bahawalpur").trim() || "Bahawalpur";
    const cleanGithub = githubHandle
      ? String(githubHandle).trim().replace(/^@/, "")
      : "";
    const cleanNotes = notes ? String(notes).trim() : "";
    const numericAge = Number(age);

    if (!cleanName || !cleanEmail || !cleanPhone || !cleanInstitute || !age) {
      return NextResponse.json(
        {
          error:
            "Please fill out your full name, email, WhatsApp/phone number, age, and school/college.",
        },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid email address (e.g. you@example.com)." },
        { status: 400 }
      );
    }

    // 2. Strict Teens-Only Age Validation (Poster: "18 or Below - TEENS ONLY!")
    if (!Number.isInteger(numericAge) || numericAge < 8 || numericAge > 18) {
      if (numericAge > 18) {
        return NextResponse.json(
          {
            error:
              "Boba Drops is strictly for teens aged 18 or below (TEENS ONLY!). Thank you for supporting teen builders!",
            ageRestriction: true,
          },
          { status: 403 }
        );
      }
      return NextResponse.json(
        { error: "Please enter a valid teen age (between 8 and 18)." },
        { status: 400 }
      );
    }

    // 3. Compulsory Laptop & Teen Eligibility Confirmation
    if (!laptopConfirmed) {
      return NextResponse.json(
        {
          error:
            "Bringing your own laptop + charger is compulsory (there are no computers at Rohi eSkills Cafe). Please check the laptop confirmation box.",
        },
        { status: 400 }
      );
    }

    if (!confirmTeen) {
      return NextResponse.json(
        {
          error:
            "Please confirm the teen eligibility & Sunday 12–3 PM attendance box.",
        },
        { status: 400 }
      );
    }

    // 4. Optional lookup of Boba Drops event row (nullable FK on event_registrations)
    const eventId = await getOptionalBobaEventId();

    // 5. Find or create user in `teenverse_users` without overwriting existing volunteer profiles
    let userId: string | null = null;
    let accountId = `TV-2026-${Math.floor(100000 + Math.random() * 900000)}`;
    let userRoles: string[] = ["teen_member", "boba_attendee"];

    const { data: existingUser } = await supabase
      .from("teenverse_users")
      .select("id, account_id, roles")
      .eq("email", cleanEmail)
      .maybeSingle();

    if (existingUser?.id) {
      userId = existingUser.id;
      accountId = existingUser.account_id || accountId;
      userRoles = Array.isArray(existingUser.roles)
        ? [...existingUser.roles]
        : ["teen_member"];
      if (!userRoles.includes("boba_attendee")) {
        userRoles.push("boba_attendee");
      }
    } else {
      const nameParts = cleanName.split(/\s+/);
      const firstName = nameParts[0] || cleanName;
      const lastName =
        nameParts.length > 1 ? nameParts.slice(1).join(" ") : "-";
      const approxBirthYear = 2026 - numericAge;
      const approxDob = `${approxBirthYear}-06-15`;

      const { data: newUser, error: createUserErr } = await supabase
        .from("teenverse_users")
        .insert({
          account_id: accountId,
          email: cleanEmail,
          phone: cleanPhone,
          first_name: firstName,
          last_name: lastName,
          father_name: "N/A (Workshop Registrant)",
          dob: approxDob,
          gender: "Prefer not to say",
          city: cleanCity,
          province: "Punjab",
          address: cleanCity,
          education_level: cleanGrade,
          institute_name: cleanInstitute,
          primary_domain: "Events & Hackathons",
          github_handle: cleanGithub || null,
          referral_source: "Boba Drops Workshop",
          roles: userRoles,
          account_status: "active",
        })
        .select("id, account_id")
        .single();

      if (createUserErr) {
        console.error(
          "Error creating teenverse_users row for Boba registrant:",
          createUserErr.message
        );
      } else if (newUser) {
        userId = newUser.id;
        accountId = newUser.account_id;
      }
    }

    // 6. Check duplicate registration by email/user_id in `event_registrations`
    const { data: existingBobaRows } = await supabase
      .from("event_registrations")
      .select("id, registration_ref, user_id, metadata")
      .ilike("registration_ref", "BOBA-%");

    const matchingReg = (existingBobaRows || []).find(
      (r) =>
        (userId && r.user_id === userId) ||
        r.metadata?.email?.toLowerCase()?.trim() === cleanEmail
    );

    const alreadyRegistered = Boolean(matchingReg);
    const registrationRef = matchingReg
      ? matchingReg.registration_ref
      : `BOBA-${Math.floor(10000 + Math.random() * 90000)}`;

    const totalSignups = alreadyRegistered
      ? (existingBobaRows || []).length
      : (existingBobaRows || []).length + 1;

    // 7. Attempt Attendee Ticket Email + Admin Alert BEFORE insert so queue status is logged accurately
    const [attendeeEmailRes, adminAlertRes] = await Promise.all([
      sendBobaConfirmationEmail({
        toEmail: cleanEmail,
        fullName: cleanName,
        age: numericAge,
        registrationRef,
        accountId,
        instituteName: cleanInstitute,
        educationLevel: cleanGrade,
      }),
      sendBobaAdminNotificationEmail({
        fullName: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        age: numericAge,
        instituteName: cleanInstitute,
        educationLevel: cleanGrade,
        city: cleanCity,
        githubHandle: cleanGithub,
        notes: cleanNotes,
        registrationRef,
        accountId,
        totalSignups,
        alreadyRegistered,
      }),
    ]);

    const ticketEmailSent = Boolean(attendeeEmailRes.success);
    const adminAlertSent = Boolean(adminAlertRes.success);

    // Sync delivery flags into teenverse_users.roles
    if (userId) {
      const nextRoles = new Set(userRoles);
      if (ticketEmailSent) nextRoles.add(ROLE_TICKET_SENT);
      else nextRoles.delete(ROLE_TICKET_SENT);

      if (adminAlertSent) nextRoles.add(ROLE_ADMIN_ALERT_SENT);
      else nextRoles.delete(ROLE_ADMIN_ALERT_SENT);

      await supabase
        .from("teenverse_users")
        .update({ roles: Array.from(nextRoles) })
        .eq("id", userId);
    }

    // 8. Build workshop metadata payload (including email queue flags)
    const metadata = {
      event_slug: BOBA_EVENT_SLUG,
      full_name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      age: numericAge,
      institute_name: cleanInstitute,
      education_level: cleanGrade,
      city: cleanCity,
      bringing_laptop: "yes",
      laptop_confirmed: true,
      github_handle: cleanGithub,
      notes: cleanNotes,
      timing: "12:00 PM - 3:00 PM",
      account_id: accountId,
      ticket_email_sent: ticketEmailSent,
      admin_alert_sent: adminAlertSent,
      registered_at: new Date().toISOString(),
      source: "teenverse.org/boba",
    };

    if (matchingReg) {
      await supabase
        .from("event_registrations")
        .update({
          team_name: cleanInstitute,
          team_role: "Boba Builder",
          metadata,
        })
        .eq("id", matchingReg.id);
    } else {
      const { error: regErr } = await supabase
        .from("event_registrations")
        .insert({
          event_id: eventId,
          user_id: userId,
          registration_ref: registrationRef,
          team_name: cleanInstitute,
          team_role: "Boba Builder",
          check_in_status: false,
          metadata,
        });

      if (regErr) {
        console.error(
          "Supabase event_registrations insert error:",
          regErr.message
        );
        return NextResponse.json(
          {
            error: "Could not save registration to database. Please try again!",
            details: regErr.message,
          },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({
      success: true,
      alreadyRegistered,
      registrationRef,
      accountId,
      emailSent: ticketEmailSent,
      emailQueued: !ticketEmailSent,
      attendee: {
        fullName: cleanName,
        email: cleanEmail,
        age: numericAge,
        instituteName: cleanInstitute,
        venue: "Rohi eSkills Cafe, Bahawalpur",
        date: "Sunday, 6/12/2026 • 12:00 PM – 3:00 PM",
      },
    });
  } catch (err: unknown) {
    console.error("Boba Registration API Error:", err);
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      {
        error:
          "Something went wrong saving your registration. Please try again!",
        details: message,
      },
      { status: 500 }
    );
  }
}
