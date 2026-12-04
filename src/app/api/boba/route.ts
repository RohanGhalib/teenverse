import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import {
  sendBobaConfirmationEmail,
  sendBobaAdminNotificationEmail,
} from "@/lib/email";

const BOBA_EVENT_SLUG = "boba-drops-2026";

async function ensureBobaEventId(): Promise<string | null> {
  const { data: existing } = await supabase
    .from("events")
    .select("id")
    .eq("slug", BOBA_EVENT_SLUG)
    .maybeSingle();

  if (existing?.id) {
    return existing.id;
  }

  const { data: created, error } = await supabase
    .from("events")
    .insert({
      slug: BOBA_EVENT_SLUG,
      name: "Boba Drops — HTML & CSS Website Workshop",
      subdomain: "teenverse.org/boba",
      description:
        "A hands-on website building workshop using HTML & CSS by Hack Club Bahawalpur × Teenverse at Rohi eSkills Cafe (Sunday 12:00 PM – 3:00 PM). Free entry + refreshments + boba! Own laptop compulsory.",
      start_date: "2026-12-06T12:00:00+05:00",
      end_date: "2026-12-06T15:00:00+05:00",
      is_active: true,
    })
    .select("id")
    .single();

  if (error) {
    console.warn("Notice creating Boba event record:", error.message);
    return null;
  }

  return created?.id || null;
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

    // 4. Ensure Boba Drops event exists in `events`
    const eventId = await ensureBobaEventId();

    // 5. Find or create user in `teenverse_users` without overwriting existing volunteer profiles
    let userId: string | null = null;
    let accountId = `TV-2026-${Math.floor(100000 + Math.random() * 900000)}`;

    const { data: existingUser } = await supabase
      .from("teenverse_users")
      .select("id, account_id")
      .eq("email", cleanEmail)
      .maybeSingle();

    if (existingUser?.id) {
      userId = existingUser.id;
      accountId = existingUser.account_id || accountId;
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
          roles: ["teen_member", "boba_attendee"],
          account_status: "active",
        })
        .select("id, account_id")
        .single();

      if (createUserErr) {
        console.warn(
          "Notice creating teenverse_users row for Boba registrant:",
          createUserErr.message
        );
      } else if (newUser) {
        userId = newUser.id;
        accountId = newUser.account_id;
      }
    }

    // 6. Build workshop metadata payload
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
      registered_at: new Date().toISOString(),
      source: "teenverse.org/boba",
    };

    // 7. Check duplicate registration or insert into `event_registrations`
    let registrationRef = `BOBA-${Math.floor(10000 + Math.random() * 90000)}`;
    let alreadyRegistered = false;

    if (eventId && userId) {
      const { data: existingReg } = await supabase
        .from("event_registrations")
        .select("id, registration_ref")
        .eq("event_id", eventId)
        .eq("user_id", userId)
        .maybeSingle();

      if (existingReg?.id) {
        alreadyRegistered = true;
        registrationRef = existingReg.registration_ref;
        await supabase
          .from("event_registrations")
          .update({
            team_name: cleanInstitute,
            team_role: "Boba Builder",
            metadata,
          })
          .eq("id", existingReg.id);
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
        }
      }
    } else if (eventId) {
      const { error: regErr } = await supabase
        .from("event_registrations")
        .insert({
          event_id: eventId,
          registration_ref: registrationRef,
          team_name: cleanInstitute,
          team_role: "Boba Builder",
          check_in_status: false,
          metadata,
        });
      if (regErr) {
        console.error(
          "Fallback event_registrations insert error:",
          regErr.message
        );
      }
    }

    // 8. Fetch total registration count for admin signup notification
    let totalSignups: number | undefined;
    if (eventId) {
      const { count } = await supabase
        .from("event_registrations")
        .select("id", { count: "exact", head: true })
        .eq("event_id", eventId);
      if (typeof count === "number") {
        totalSignups = count;
      }
    }

    // 9. Non-blocking audit log
    supabase
      .from("activity_logs")
      .insert({
        user_id: userId,
        action: alreadyRegistered
          ? "BOBA_REGISTRATION_UPDATED"
          : "BOBA_REGISTRATION_SUBMITTED",
        ip_address: req.headers.get("x-forwarded-for") || "unknown",
        user_agent: req.headers.get("user-agent") || "unknown",
        details: {
          registrationRef,
          email: cleanEmail,
          age: numericAge,
          city: cleanCity,
        },
      })
      .then(() => {});

    // 10. Dispatch Attendee Ticket Email + Automatic Admin Alert to muhammadrohanghalib@gmail.com
    const [attendeeEmailRes] = await Promise.all([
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

    return NextResponse.json({
      success: true,
      alreadyRegistered,
      registrationRef,
      accountId,
      emailSent: attendeeEmailRes.success,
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
