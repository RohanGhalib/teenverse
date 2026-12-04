import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY || "";
export const resend = new Resend(resendApiKey);

const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || "Teenverse Pakistan <welcome@mail.teenverse.org>";

// Public URLs for links and assets in emails
const LOGO_URL = "https://raw.githubusercontent.com/RohanGhalib/teenverse/main/public/logo.png";
const INSTAGRAM_URL = "https://instagram.com/teenversepk";
const DISCORD_URL = "https://discord.gg/7798S8e4z3";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://teenverse.org";

export interface WelcomeEmailParams {
  toEmail: string;
  firstName: string;
  lastName: string;
  accountId: string;
  applicationRef: string;
  primaryDomain: string;
  city: string;
}

export interface StatusUpdateEmailParams {
  toEmail: string;
  firstName: string;
  applicationRef: string;
  newStatus: "submitted" | "under_review" | "shortlisted" | "accepted" | "orientation_scheduled" | "rejected" | "document_reupload_requested";
  statusMessage?: string;
  domainName?: string;
}

/**
 * Common Social & Community CTA block for all Teenverse emails
 */
function getEmailSocialFooter(): string {
  return `
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top: 24px; border-top: 1px solid #166B42; padding-top: 20px;">
      <tr>
        <td align="center">
          <p style="margin: 0 0 12px 0; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.5px; color: #CCFF00; font-family: monospace;">
            CONNECT WITH TEENVERSE SQUAD
          </p>
          <table cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td style="padding: 4px 6px;">
                <a href="${INSTAGRAM_URL}" target="_blank" style="display: inline-block; background: linear-gradient(45deg, #E1306C, #F77737); color: #FFFFFF; text-decoration: none; font-size: 11px; font-weight: 800; padding: 7px 14px; border-radius: 8px; font-family: sans-serif;">
                  📸 Instagram @teenversepk
                </a>
              </td>
              <td style="padding: 4px 6px;">
                <a href="${DISCORD_URL}" target="_blank" style="display: inline-block; background-color: #5865F2; color: #FFFFFF; text-decoration: none; font-size: 11px; font-weight: 800; padding: 7px 14px; border-radius: 8px; font-family: sans-serif;">
                  🎮 Join Discord Community
                </a>
              </td>
              <td style="padding: 4px 6px;">
                <a href="${SITE_URL}/cockpit" target="_blank" style="display: inline-block; background-color: #CCFF00; color: #042113; text-decoration: none; font-size: 11px; font-weight: 900; padding: 7px 14px; border-radius: 8px; font-family: monospace;">
                  ⚡ Cockpit Portal
                </a>
              </td>
            </tr>
          </table>
          <p style="margin: 16px 0 0 0; font-size: 11px; color: #6EE7B7; font-family: monospace;">
            © 2026 TEENVERSE PAKISTAN • "Cool nerds doing fun things." 💚
          </p>
          <p style="margin: 4px 0 0 0; font-size: 10px; color: #34D399; opacity: 0.7; font-family: sans-serif;">
            Empowering Pakistani Teen Builders, Coders & Creators.
          </p>
        </td>
      </tr>
    </table>
  `;
}

/**
 * Send 6-digit Numeric OTP Email via Resend
 */
export async function sendOtpEmail(toEmail: string, firstName: string, otpCode: string) {
  const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Teenverse Verification Code</title>
      </head>
      <body style="margin: 0; padding: 24px 12px; background-color: #041D10; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
        <table width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td align="center">
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 520px; background-color: #082D19; border: 3px solid #CCFF00; border-radius: 16px; box-shadow: 0 12px 35px rgba(0,0,0,0.6); overflow: hidden;">
                <!-- Header -->
                <tr>
                  <td align="center" style="background-color: #042113; padding: 24px 20px; border-bottom: 2px solid #166B42;">
                    <img src="${LOGO_URL}" alt="Teenverse Logo" width="130" style="display: block; margin: 0 auto 10px auto; max-width: 130px; height: auto;" />
                    <span style="display: inline-block; background-color: #CCFF00; color: #042113; font-size: 10px; font-weight: 900; font-family: monospace; padding: 3px 10px; border-radius: 12px; text-transform: uppercase; letter-spacing: 1px;">
                      EMAIL VERIFICATION
                    </span>
                  </td>
                </tr>

                <!-- Content -->
                <tr>
                  <td style="padding: 28px 24px; text-align: center;">
                    <h2 style="margin: 0 0 12px 0; color: #FFFFFF; font-size: 22px; font-weight: 800; line-height: 1.3;">
                      Hey ${firstName}! 👋
                    </h2>
                    <p style="margin: 0 0 20px 0; color: #E6FFFA; font-size: 14px; line-height: 1.6;">
                      Use the 6-digit one-time passcode below to verify your email address and continue with your Teenverse application:
                    </p>

                    <!-- OTP Code Box -->
                    <table width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td align="center" style="padding: 10px 0 20px 0;">
                          <div style="display: inline-block; background-color: #042113; color: #CCFF00; font-size: 38px; font-weight: 900; font-family: 'Courier New', monospace; letter-spacing: 8px; padding: 14px 28px; border-radius: 14px; border: 3px solid #CCFF00; box-shadow: 0 4px 18px rgba(204,255,0,0.25);">
                            ${otpCode}
                          </div>
                        </td>
                      </tr>
                    </table>

                    <p style="margin: 0 0 16px 0; color: #A7F3D0; font-size: 12px; line-height: 1.5; font-family: monospace;">
                      ⏳ This verification code expires in <strong>10 minutes</strong>.
                    </p>
                    <p style="margin: 0; color: #6EE7B7; font-size: 11px; line-height: 1.4;">
                      If you didn&apos;t request this verification code, you can safely ignore this email.
                    </p>

                    ${getEmailSocialFooter()}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;

  try {
    const data = await resend.emails.send({
      from: FROM_EMAIL,
      to: [toEmail],
      subject: `🔑 Your Teenverse Verification Code: ${otpCode}`,
      html: htmlContent,
    });
    return { success: true, data };
  } catch (error) {
    console.error("Failed to send OTP email via Resend:", error);
    return { success: false, error };
  }
}

/**
 * Send official Welcome & Application Confirmation Email via Resend
 */
export async function sendWelcomeEmail(params: WelcomeEmailParams) {
  const { toEmail, firstName, lastName, accountId, applicationRef, primaryDomain, city } = params;

  const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Welcome to Teenverse Pakistan</title>
      </head>
      <body style="margin: 0; padding: 24px 12px; background-color: #041D10; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
        <table width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td align="center">
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 600px; background-color: #082D19; border: 3px solid #CCFF00; border-radius: 16px; box-shadow: 0 12px 35px rgba(0,0,0,0.6); overflow: hidden;">
                <!-- Header -->
                <tr>
                  <td align="center" style="background-color: #042113; padding: 26px 20px; border-bottom: 2px solid #166B42;">
                    <img src="${LOGO_URL}" alt="Teenverse Logo" width="140" style="display: block; margin: 0 auto 12px auto; max-width: 140px; height: auto;" />
                    <div style="display: inline-block; background-color: #CCFF00; color: #042113; font-size: 11px; font-weight: 900; font-family: monospace; padding: 4px 12px; border-radius: 14px; text-transform: uppercase; letter-spacing: 1px;">
                      ACCOUNT ID: ${accountId}
                    </div>
                  </td>
                </tr>

                <!-- Body -->
                <tr>
                  <td style="padding: 30px 24px;">
                    <h1 style="margin: 0 0 12px 0; color: #FFFFFF; font-size: 24px; font-weight: 900; line-height: 1.3;">
                      Welcome to the Squad, ${firstName}! 🚀
                    </h1>
                    <p style="margin: 0 0 18px 0; color: #E6FFFA; font-size: 14px; line-height: 1.6;">
                      Your application for the <strong style="color: #CCFF00;">${primaryDomain}</strong> domain has been successfully submitted and your central Teenverse Account is now active!
                    </p>

                    <!-- Account Details Card -->
                    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #042113; border: 2px solid #166B42; border-radius: 12px; margin: 18px 0; padding: 18px;">
                      <tr>
                        <td>
                          <p style="margin: 0 0 10px 0; font-size: 11px; font-weight: 800; color: #CCFF00; font-family: monospace; text-transform: uppercase; letter-spacing: 1px;">
                            📋 OFFICIAL ACCOUNT CREDENTIALS
                          </p>
                          <table width="100%" cellpadding="4" cellspacing="0" border="0" style="font-size: 13px; font-family: monospace; color: #E6FFFA;">
                            <tr>
                              <td style="color: #6EE7B7; width: 40%;">Account ID:</td>
                              <td style="color: #CCFF00; font-weight: bold;">${accountId}</td>
                            </tr>
                            <tr>
                              <td style="color: #6EE7B7;">Application Ref:</td>
                              <td style="color: #00F0FF; font-weight: bold;">${applicationRef}</td>
                            </tr>
                            <tr>
                              <td style="color: #6EE7B7;">Full Name:</td>
                              <td style="color: #FFFFFF; font-weight: bold;">${firstName} ${lastName}</td>
                            </tr>
                            <tr>
                              <td style="color: #6EE7B7;">Target Domain:</td>
                              <td style="color: #FFFFFF; font-weight: bold;">${primaryDomain}</td>
                            </tr>
                            <tr>
                              <td style="color: #6EE7B7;">City:</td>
                              <td style="color: #FFFFFF; font-weight: bold;">${city}</td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>

                    <!-- Cockpit Action Button -->
                    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin: 20px 0;">
                      <tr>
                        <td align="center">
                          <a href="${SITE_URL}/cockpit" target="_blank" style="display: inline-block; background-color: #CCFF00; color: #042113; text-decoration: none; font-size: 13px; font-weight: 900; padding: 12px 28px; border-radius: 12px; font-family: monospace; text-transform: uppercase; letter-spacing: 0.5px; box-shadow: 0 4px 15px rgba(204,255,0,0.3);">
                            ⚡ OPEN MY COCKPIT &amp; DIGITAL ID &rarr;
                          </a>
                        </td>
                      </tr>
                    </table>

                    <!-- Volunteer Pledge Box -->
                    <div style="background-color: #052715; border-left: 4px solid #CCFF00; padding: 14px 16px; margin: 20px 0; border-radius: 4px;">
                      <p style="margin: 0; color: #D1FAE5; font-size: 12px; line-height: 1.6; font-style: italic;">
                        &ldquo;As a volunteer member of Teenverse Pakistan, I pledge to act with integrity, support every member of our squad, and focus on BUILDING real solutions for our community.&rdquo;
                      </p>
                    </div>

                    <!-- Next Steps -->
                    <h3 style="margin: 20px 0 10px 0; color: #00F0FF; font-size: 14px; font-weight: 800; text-transform: uppercase; font-family: monospace; letter-spacing: 0.5px;">
                      WHAT HAPPENS NEXT?
                    </h3>
                    <table width="100%" cellpadding="4" cellspacing="0" border="0" style="font-size: 13px; color: #E6FFFA; line-height: 1.6;">
                      <tr>
                        <td style="vertical-align: top; color: #CCFF00; font-weight: bold; width: 22px;">1.</td>
                        <td>Our leadership team will review your student verification and skills.</td>
                      </tr>
                      <tr>
                        <td style="vertical-align: top; color: #CCFF00; font-weight: bold;">2.</td>
                        <td>You will receive status updates via email &amp; Discord onboarding.</td>
                      </tr>
                      <tr>
                        <td style="vertical-align: top; color: #CCFF00; font-weight: bold;">3.</td>
                        <td>Make sure to connect your Discord in Cockpit to claim your roles!</td>
                      </tr>
                    </table>

                    ${getEmailSocialFooter()}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;

  try {
    const data = await resend.emails.send({
      from: FROM_EMAIL,
      to: [toEmail],
      subject: `🚀 Welcome to Teenverse! Account ID: ${accountId}`,
      html: htmlContent,
    });
    return { success: true, data };
  } catch (error) {
    console.error("Failed to send welcome email via Resend:", error);
    return { success: false, error };
  }
}

/**
 * Send Application Status Update Email via Resend
 */
export async function sendStatusUpdateEmail(params: StatusUpdateEmailParams) {
  const { toEmail, firstName, applicationRef, newStatus, statusMessage, domainName } = params;

  const statusConfig: Record<string, { title: string; badge: string; color: string; bg: string; subtitle: string }> = {
    submitted: {
      title: "Application Received & Queued 📥",
      badge: "SUBMITTED ⚪",
      color: "#FFFFFF",
      bg: "#166B42",
      subtitle: "Your application is logged in our central database and queued for review.",
    },
    under_review: {
      title: "Application Under Active Review 🔍",
      badge: "UNDER REVIEW 🟡",
      color: "#042113",
      bg: "#FFCC00",
      subtitle: "Our domain squad leads are currently evaluating your profile and motivation answers.",
    },
    shortlisted: {
      title: "You're Shortlisted for Season '26! ✨",
      badge: "SHORTLISTED 🌟",
      color: "#042113",
      bg: "#00F0FF",
      subtitle: "Great news! You have passed the first stage of evaluation.",
    },
    accepted: {
      title: "Congratulations! Application ACCEPTED 🎉",
      badge: "ACCEPTED 🟢",
      color: "#042113",
      bg: "#CCFF00",
      subtitle: "Welcome officially to the Teenverse Pakistan core volunteer squad!",
    },
    orientation_scheduled: {
      title: "Orientation / Onboarding Scheduled! 🚀",
      badge: "ORIENTATION SCHEDULED 🎯",
      color: "#FFFFFF",
      bg: "#FF3366",
      subtitle: "Your domain squad onboarding and orientation session has been scheduled.",
    },
    rejected: {
      title: "Update Regarding Your Application 🤍",
      badge: "APPLICATION UPDATE 📋",
      color: "#FFFFFF",
      bg: "#4B5563",
      subtitle: "Thank you for applying to Teenverse Pakistan. We encourage you to keep building and participate in our open public hackathons.",
    },
    document_reupload_requested: {
      title: "Action Required: Re-upload Verification Document ⚠️",
      badge: "RE-UPLOAD REQUIRED 📄",
      color: "#042113",
      bg: "#FF9900",
      subtitle: "The student proof document you provided could not be verified or was unclear. Please review the reviewer's note below and re-upload a clear copy in your Cockpit.",
    },
  };

  const currentStatus = statusConfig[newStatus] || statusConfig.under_review;

  const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Teenverse Application Status Update</title>
      </head>
      <body style="margin: 0; padding: 24px 12px; background-color: #041D10; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
        <table width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td align="center">
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 600px; background-color: #082D19; border: 3px solid #CCFF00; border-radius: 16px; box-shadow: 0 12px 35px rgba(0,0,0,0.6); overflow: hidden;">
                <!-- Header -->
                <tr>
                  <td align="center" style="background-color: #042113; padding: 24px 20px; border-bottom: 2px solid #166B42;">
                    <img src="${LOGO_URL}" alt="Teenverse Logo" width="130" style="display: block; margin: 0 auto 10px auto; max-width: 130px; height: auto;" />
                    <span style="display: inline-block; background-color: ${currentStatus.bg}; color: ${currentStatus.color}; font-size: 11px; font-weight: 900; font-family: monospace; padding: 4px 12px; border-radius: 12px; text-transform: uppercase; letter-spacing: 1px;">
                      ${currentStatus.badge}
                    </span>
                  </td>
                </tr>

                <!-- Body -->
                <tr>
                  <td style="padding: 28px 24px;">
                    <h2 style="margin: 0 0 10px 0; color: #FFFFFF; font-size: 22px; font-weight: 900; line-height: 1.3;">
                      Hi ${firstName},
                    </h2>
                    <p style="margin: 0 0 16px 0; color: #E6FFFA; font-size: 14px; line-height: 1.6;">
                      There is an official status update regarding your Teenverse volunteer application (Ref: <strong style="color: #CCFF00; font-family: monospace;">${applicationRef}</strong>)${domainName ? ` for <strong>${domainName}</strong>` : ""}:
                    </p>

                    <!-- Status Display Box -->
                    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #042113; border: 2px solid #166B42; border-radius: 12px; margin: 16px 0; padding: 18px;">
                      <tr>
                        <td>
                          <div style="font-size: 16px; font-weight: 900; color: #CCFF00; font-family: monospace; margin-bottom: 6px;">
                            ${currentStatus.title}
                          </div>
                          <div style="font-size: 13px; color: #D1FAE5; line-height: 1.5;">
                            ${currentStatus.subtitle}
                          </div>
                        </td>
                      </tr>
                    </table>

                    <!-- Custom Reviewer Notes if provided -->
                    ${
                      statusMessage
                        ? `
                        <div style="background-color: #052715; border-left: 4px solid #00F0FF; padding: 14px 16px; margin: 18px 0; border-radius: 6px;">
                          <p style="margin: 0 0 6px 0; font-size: 11px; font-weight: 800; color: #00F0FF; font-family: monospace; text-transform: uppercase; letter-spacing: 0.5px;">
                            💬 MESSAGE FROM REVIEWER / SQUAD LEAD:
                          </p>
                          <p style="margin: 0; color: #F0FFF4; font-size: 13px; line-height: 1.6; white-space: pre-wrap;">
                            ${statusMessage}
                          </p>
                        </div>
                      `
                        : ""
                    }

                    <!-- Cockpit Action Button -->
                    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin: 24px 0 16px 0;">
                      <tr>
                        <td align="center">
                          <a href="${SITE_URL}/cockpit" target="_blank" style="display: inline-block; background-color: #CCFF00; color: #042113; text-decoration: none; font-size: 13px; font-weight: 900; padding: 12px 28px; border-radius: 12px; font-family: monospace; text-transform: uppercase; letter-spacing: 0.5px; box-shadow: 0 4px 15px rgba(204,255,0,0.3);">
                            ⚡ VIEW STATUS IN COCKPIT &rarr;
                          </a>
                        </td>
                      </tr>
                    </table>

                    ${getEmailSocialFooter()}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;

  try {
    const data = await resend.emails.send({
      from: FROM_EMAIL,
      to: [toEmail],
      subject: `⚡ Teenverse Status Update: ${currentStatus.title}`,
      html: htmlContent,
    });
    return { success: true, data };
  } catch (error) {
    console.error("Failed to send status update email via Resend:", error);
    return { success: false, error };
  }
}

export interface CustomBroadcastEmailParams {
  toEmail: string | string[];
  subject: string;
  headline: string;
  badgeText?: string;
  htmlBody: string;
  ctaButton?: {
    text: string;
    url: string;
  };
}

/**
 * Generate full Teenverse-themed HTML email template
 */
export function generateTeenverseCustomEmailHtml(params: {
  headline: string;
  badgeText?: string;
  htmlBody: string;
  ctaButton?: {
    text: string;
    url: string;
  };
}): string {
  const { headline, badgeText = "OFFICIAL ANNOUNCEMENT", htmlBody, ctaButton } = params;

  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${headline || "Teenverse Pakistan"}</title>
        <style>
          body { margin: 0; padding: 24px 12px; background-color: #041D10; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased; }
          .tv-content p { margin: 0 0 16px 0; line-height: 1.7; color: #E6FFFA; font-size: 14px; }
          .tv-content strong, .tv-content b { color: #CCFF00; font-weight: 800; }
          .tv-content em, .tv-content i { color: #A7F3D0; font-style: italic; }
          .tv-content hr { border: 0; height: 1px; background: #166B42; margin: 24px 0; }
          .tv-content img { max-width: 100%; height: auto; border-radius: 12px; margin: 14px 0; border: 2px solid #166B42; display: block; }
          .tv-content a { color: #00F0FF; text-decoration: underline; }
          .tv-content h1, .tv-content h2, .tv-content h3 { color: #FFFFFF; font-weight: 800; margin: 20px 0 10px 0; }
          .tv-content ul, .tv-content ol { margin: 0 0 16px 20px; padding: 0; color: #E6FFFA; font-size: 14px; }
          .tv-content li { margin-bottom: 6px; }
        </style>
      </head>
      <body style="margin: 0; padding: 24px 12px; background-color: #041D10; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
        <table width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td align="center">
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 600px; background-color: #082D19; border: 3px solid #CCFF00; border-radius: 16px; box-shadow: 0 12px 35px rgba(0,0,0,0.6); overflow: hidden;">
                <!-- Header -->
                <tr>
                  <td align="center" style="background-color: #042113; padding: 26px 20px; border-bottom: 2px solid #166B42;">
                    <img src="${LOGO_URL}" alt="Teenverse Logo" width="140" style="display: block; margin: 0 auto 12px auto; max-width: 140px; height: auto;" />
                    <div style="display: inline-block; background-color: #CCFF00; color: #042113; font-size: 11px; font-weight: 900; font-family: monospace; padding: 4px 12px; border-radius: 14px; text-transform: uppercase; letter-spacing: 1px;">
                      ${badgeText}
                    </div>
                  </td>
                </tr>

                <!-- Body -->
                <tr>
                  <td style="padding: 30px 24px;">
                    ${
                      headline
                        ? `<h1 style="margin: 0 0 18px 0; color: #FFFFFF; font-size: 24px; font-weight: 900; line-height: 1.3;">
                            ${headline}
                          </h1>`
                        : ""
                    }
                    
                    <!-- Content Area -->
                    <div class="tv-content" style="color: #E6FFFA; font-size: 14px; line-height: 1.7;">
                      ${htmlBody}
                    </div>

                    ${
                      ctaButton && ctaButton.text && ctaButton.url
                        ? `
                        <!-- CTA Action Button -->
                        <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin: 28px 0 18px 0;">
                          <tr>
                            <td align="center">
                              <a href="${ctaButton.url}" target="_blank" style="display: inline-block; background-color: #CCFF00; color: #042113; text-decoration: none; font-size: 13px; font-weight: 900; padding: 12px 28px; border-radius: 12px; font-family: monospace; text-transform: uppercase; letter-spacing: 0.5px; box-shadow: 0 4px 15px rgba(204,255,0,0.3);">
                                ${ctaButton.text} &rarr;
                              </a>
                            </td>
                          </tr>
                        </table>
                      `
                        : ""
                    }

                    ${getEmailSocialFooter()}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;
}

/**
 * Send a custom broadcast email to a single recipient or small list
 */
export async function sendCustomBroadcastEmail(params: CustomBroadcastEmailParams) {
  const { toEmail, subject, headline, badgeText, htmlBody, ctaButton } = params;
  const htmlContent = generateTeenverseCustomEmailHtml({
    headline,
    badgeText,
    htmlBody,
    ctaButton,
  });

  try {
    const data = await resend.emails.send({
      from: FROM_EMAIL,
      to: Array.isArray(toEmail) ? toEmail : [toEmail],
      subject,
      html: htmlContent,
    });
    return { success: true, data };
  } catch (error: any) {
    console.error("Failed to send custom broadcast email via Resend:", error);
    return { success: false, error: error?.message || String(error) };
  }
}

/**
 * Dispatch broadcast email to multiple recipients individually (in concurrency chunks)
 * Ensures privacy so recipients cannot see other addresses.
 */
export async function sendBatchBroadcastEmails(
  recipients: string[],
  params: Omit<CustomBroadcastEmailParams, "toEmail">
) {
  const htmlContent = generateTeenverseCustomEmailHtml({
    headline: params.headline,
    badgeText: params.badgeText,
    htmlBody: params.htmlBody,
    ctaButton: params.ctaButton,
  });

  const uniqueRecipients = Array.from(
    new Set(recipients.map((r) => r.trim().toLowerCase()).filter(Boolean))
  );

  let sentCount = 0;
  let failedCount = 0;
  const errors: string[] = [];

  // Send in chunks of 5 concurrently to respect rate limits
  const chunkSize = 5;
  for (let i = 0; i < uniqueRecipients.length; i += chunkSize) {
    const chunk = uniqueRecipients.slice(i, i + chunkSize);
    await Promise.all(
      chunk.map(async (email) => {
        try {
          const res = await resend.emails.send({
            from: FROM_EMAIL,
            to: [email],
            subject: params.subject,
            html: htmlContent,
          });
          if (res.error) {
            failedCount++;
            errors.push(`${email}: ${res.error.message}`);
          } else {
            sentCount++;
          }
        } catch (err: any) {
          failedCount++;
          errors.push(`${email}: ${err?.message || "Unknown error"}`);
        }
      })
    );
  }

  return {
    success: failedCount === 0,
    total: uniqueRecipients.length,
    sentCount,
    failedCount,
    errors,
  };
}

const BOBA_ADMIN_NOTIFY_EMAIL = "muhammadrohanghalib@gmail.com";

export interface BobaConfirmationEmailParams {
  toEmail: string;
  fullName: string;
  age: number;
  registrationRef: string;
  accountId: string;
  instituteName: string;
  educationLevel?: string;
}

export function generateBobaTicketEmailHtml(params: Omit<BobaConfirmationEmailParams, "toEmail">): string {
  const {
    fullName,
    age,
    registrationRef,
    accountId,
    instituteName,
    educationLevel,
  } = params;

  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Your Official Boba Drops Workshop Ticket (${registrationRef})</title>
      </head>
      <body style="margin: 0; padding: 24px 12px; background-color: #2B1202; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
        <table width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td align="center">
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 600px; background-color: #B76211; border: 4px solid #3B1D04; border-radius: 22px; box-shadow: 0 14px 40px rgba(0,0,0,0.55); overflow: hidden;">
                <!-- Teenverse × Hack Club Header -->
                <tr>
                  <td align="center" style="background-color: #042113; padding: 22px 20px; border-bottom: 4px solid #CCFF00;">
                    <img src="${LOGO_URL}" alt="Teenverse Logo" width="140" style="display: block; margin: 0 auto 10px auto; max-width: 140px; height: auto;" />
                    <span style="display: inline-block; background-color: #FDDEAF; color: #3B1D04; font-size: 11px; font-weight: 900; font-family: monospace; padding: 4px 12px; border-radius: 999px; text-transform: uppercase; letter-spacing: 1px; border: 2px solid #3B1D04;">
                      🧋 BOBA DROPS × HACK CLUB BAHAWALPUR
                    </span>
                  </td>
                </tr>

                <!-- Perforated Cream Entry Ticket -->
                <tr>
                  <td style="padding: 24px 18px;">
                    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #FFF3DC; border: 3px solid #3B1D04; border-radius: 18px; overflow: hidden;">
                      <!-- Ticket Top Stub -->
                      <tr>
                        <td style="background-color: #3B1D04; padding: 14px 20px; border-bottom: 3px dashed #FDDEAF;">
                          <table width="100%" cellpadding="0" cellspacing="0" border="0">
                            <tr>
                              <td align="left">
                                <span style="display: inline-block; background-color: #EC3750; color: #FFFFFF; font-size: 10px; font-weight: 900; font-family: monospace; padding: 3px 9px; border-radius: 6px; text-transform: uppercase; letter-spacing: 1px;">
                                  🎟️ OFFICIAL ENTRY TICKET
                                </span>
                              </td>
                              <td align="right" style="color: #CCFF00; font-family: monospace; font-size: 11px; font-weight: 900;">
                                ADMIT ONE TEEN
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>

                      <!-- Ticket Main Content -->
                      <tr>
                        <td style="padding: 24px 22px;">
                          <h1 style="margin: 0 0 8px 0; color: #3B1D04; font-size: 24px; font-weight: 900; line-height: 1.25;">
                            You&apos;re Confirmed, ${fullName}! 🧋✨
                          </h1>
                          <p style="margin: 0 0 18px 0; color: #5A2D06; font-size: 14px; line-height: 1.6;">
                            Here is your official entry ticket for the <strong>Boba Drops HTML &amp; CSS Website Workshop</strong>. Learn from scratch (no coding experience needed!), publish your own website live, and enjoy free refreshments &amp; boba!
                          </p>

                          <!-- Scannable Ticket Code Banner -->
                          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #042113; border: 3px solid #3B1D04; border-radius: 14px; margin-bottom: 18px;">
                            <tr>
                              <td align="center" style="padding: 16px 14px;">
                                <div style="color: #A7F3D0; font-size: 10px; font-family: monospace; text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 4px;">
                                  PRESENT THIS PASS CODE AT CHECK-IN
                                </div>
                                <div style="color: #CCFF00; font-size: 28px; font-weight: 900; font-family: 'Courier New', monospace; letter-spacing: 3px;">
                                  ${registrationRef}
                                </div>
                                <div style="color: #FDDEAF; font-size: 11px; font-family: monospace; margin-top: 4px;">
                                  Teenverse ID: ${accountId}
                                </div>
                              </td>
                            </tr>
                          </table>

                          <!-- Event & Attendee Grid -->
                          <table width="100%" cellpadding="7" cellspacing="0" border="0" style="background-color: #FDDEAF; border: 2px solid #3B1D04; border-radius: 14px; padding: 12px; font-size: 13px; font-family: monospace; color: #3B1D04; margin-bottom: 18px;">
                            <tr>
                              <td style="font-weight: 800; width: 38%;">👤 Attendee:</td>
                              <td style="font-weight: 900;">${fullName} (Age ${age})</td>
                            </tr>
                            <tr>
                              <td style="font-weight: 800;">🏫 Institute:</td>
                              <td>${instituteName}${educationLevel ? ` • ${educationLevel}` : ""}</td>
                            </tr>
                            <tr>
                              <td style="font-weight: 800;">📅 Date:</td>
                              <td><strong>Sunday, 6 December 2026 (6/12/2026)</strong></td>
                            </tr>
                            <tr>
                              <td style="font-weight: 800;">⏰ Timing:</td>
                              <td><strong style="color: #B76211;">12:00 PM – 3:00 PM</strong></td>
                            </tr>
                            <tr>
                              <td style="font-weight: 800;">📍 Venue:</td>
                              <td><strong>Rohi eSkills Cafe, Bahawalpur</strong></td>
                            </tr>
                            <tr>
                              <td style="font-weight: 800;">🎁 Entry:</td>
                              <td><strong style="color: #15803D;">FREE ENTRY + Refreshments 🧋</strong></td>
                            </tr>
                          </table>

                          <!-- Mandatory Laptop Notice -->
                          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #FFF0F2; border: 2px solid #EC3750; border-radius: 12px; padding: 14px 16px; margin-bottom: 18px;">
                            <tr>
                              <td>
                                <div style="color: #C91C32; font-size: 12px; font-weight: 900; font-family: monospace; text-transform: uppercase; margin-bottom: 4px;">
                                  💻 COMPULSORY: BRING YOUR OWN LAPTOP + CHARGER!
                                </div>
                                <div style="color: #7F1D1D; font-size: 12.5px; line-height: 1.5;">
                                  There are <strong>no computers at Rohi eSkills Cafe</strong>. Every participant must bring a charged laptop and charger to build &amp; deploy their website during the 12:00 PM – 3:00 PM session.
                                </div>
                              </td>
                            </tr>
                          </table>

                          <p style="margin: 0 0 8px 0; font-size: 12px; font-weight: 900; text-transform: uppercase; color: #3B1D04; font-family: monospace;">
                            Sunday Checklist:
                          </p>
                          <ul style="margin: 0 0 20px 18px; padding: 0; color: #5A2D06; font-size: 13px; line-height: 1.65;">
                            <li>Arrive by <strong>11:50 AM</strong> at <strong>Rohi eSkills Cafe, Bahawalpur</strong> with this ticket code (<strong>${registrationRef}</strong>).</li>
                            <li>Pack your <strong>laptop + charger</strong> (fully charged!).</li>
                            <li>Join the Teenverse Discord server below for live venue pin &amp; announcements.</li>
                          </ul>

                          <table width="100%" cellpadding="0" cellspacing="0" border="0">
                            <tr>
                              <td align="center">
                                <a href="${SITE_URL}/boba" target="_blank" style="display: inline-block; background-color: #042113; color: #CCFF00; text-decoration: none; font-size: 12px; font-weight: 900; padding: 12px 24px; border-radius: 12px; font-family: monospace; text-transform: uppercase; letter-spacing: 0.5px; border: 2px solid #3B1D04;">
                                  🧋 OPEN TEENVERSE.ORG/BOBA &rarr;
                                </a>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>

                    <!-- Social Footer Card -->
                    <div style="background-color: #042113; border: 2px solid #CCFF00; border-radius: 14px; padding: 16px; margin-top: 16px;">
                      ${getEmailSocialFooter()}
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;
}

/**
 * Send Boba Drops Workshop Registration Entry Ticket via Resend
 */
export async function sendBobaConfirmationEmail(params: BobaConfirmationEmailParams) {
  const { toEmail, registrationRef, ...rest } = params;
  const htmlContent = generateBobaTicketEmailHtml({ registrationRef, ...rest });

  try {
    const res = await resend.emails.send({
      from: FROM_EMAIL,
      to: [toEmail],
      subject: `🎟️ Your Boba Drops Ticket (${registrationRef}) — Sun 12–3 PM @ Rohi eSkills Cafe`,
      html: htmlContent,
    });
    if (res.error) {
      const isRateLimit =
        (res.error as { statusCode?: number; name?: string })?.statusCode === 429 ||
        (res.error as { name?: string })?.name === "daily_quota_exceeded";
      console.warn("Resend rejected Boba confirmation email:", res.error);
      return { success: false, error: res.error, isRateLimit };
    }
    return { success: true, data: res.data };
  } catch (error) {
    console.error("Failed to send Boba confirmation email via Resend:", error);
    return { success: false, error, isRateLimit: false };
  }
}

export interface BobaAdminAlertParams {
  fullName: string;
  email: string;
  phone: string;
  age: number;
  instituteName: string;
  educationLevel: string;
  city: string;
  githubHandle?: string;
  notes?: string;
  registrationRef: string;
  accountId: string;
  totalSignups?: number;
  alreadyRegistered?: boolean;
}

/**
 * Automatic signup alert email to muhammadrohanghalib@gmail.com whenever someone registers on /boba
 */
export async function sendBobaAdminNotificationEmail(params: BobaAdminAlertParams) {
  const {
    fullName,
    email,
    phone,
    age,
    instituteName,
    educationLevel,
    city,
    githubHandle,
    notes,
    registrationRef,
    accountId,
    totalSignups,
    alreadyRegistered,
  } = params;

  const digitsOnly = phone.replace(/\D/g, "");
  const waNumber = digitsOnly.startsWith("0")
    ? `92${digitsOnly.slice(1)}`
    : digitsOnly;

  const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Boba Drops Signup</title>
      </head>
      <body style="margin: 0; padding: 20px 12px; background-color: #041D10; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
        <table width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td align="center">
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 580px; background-color: #082D19; border: 3px solid #FDDEAF; border-radius: 18px; overflow: hidden;">
                <tr>
                  <td style="background-color: #042113; padding: 20px; border-bottom: 2px solid #166B42;" align="center">
                    <img src="${LOGO_URL}" alt="Teenverse" width="125" style="display: block; margin: 0 auto 10px auto;" />
                    <span style="display: inline-block; background-color: #FDDEAF; color: #3B1D04; font-size: 11px; font-weight: 900; font-family: monospace; padding: 4px 12px; border-radius: 999px; text-transform: uppercase;">
                      ${alreadyRegistered ? "🔄 UPDATED BOBA SIGNUP" : "🧋 NEW BOBA DROPS SIGNUP"}${totalSignups ? ` • TOTAL #${totalSignups}` : ""}
                    </span>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 24px 22px; color: #F0FFF4;">
                    <h2 style="margin: 0 0 6px 0; font-size: 20px; color: #FFFFFF;">
                      ${fullName} <span style="color: #CCFF00;">(Age ${age})</span> just signed up! 🎉
                    </h2>
                    <p style="margin: 0 0 16px 0; font-size: 13px; color: #A7F3D0;">
                      Registered via <strong>teenverse.org/boba</strong> for Sunday, 6/12/2026 (12:00 PM – 3:00 PM) at Rohi eSkills Cafe.
                    </p>

                    <table width="100%" cellpadding="7" cellspacing="0" border="0" style="background-color: #042113; border: 2px solid #166B42; border-radius: 12px; padding: 12px; font-size: 13px; font-family: monospace; color: #E6FFFA; margin-bottom: 18px;">
                      <tr>
                        <td style="color: #6EE7B7; width: 38%;">Ticket Ref:</td>
                        <td style="color: #FDDEAF; font-weight: 900;">${registrationRef}</td>
                      </tr>
                      <tr>
                        <td style="color: #6EE7B7;">Teenverse ID:</td>
                        <td style="color: #CCFF00; font-weight: 700;">${accountId}</td>
                      </tr>
                      <tr>
                        <td style="color: #6EE7B7;">Full Name:</td>
                        <td><strong>${fullName}</strong></td>
                      </tr>
                      <tr>
                        <td style="color: #6EE7B7;">Age:</td>
                        <td><strong>${age} years old</strong></td>
                      </tr>
                      <tr>
                        <td style="color: #6EE7B7;">Email:</td>
                        <td><a href="mailto:${email}" style="color: #00F0FF;">${email}</a></td>
                      </tr>
                      <tr>
                        <td style="color: #6EE7B7;">WhatsApp / Phone:</td>
                        <td>
                          <strong>${phone}</strong>
                          ${waNumber.length >= 10 ? ` • <a href="https://wa.me/${waNumber}" style="color: #CCFF00;">Chat on WhatsApp ↗</a>` : ""}
                        </td>
                      </tr>
                      <tr>
                        <td style="color: #6EE7B7;">School / College:</td>
                        <td>${instituteName}</td>
                      </tr>
                      <tr>
                        <td style="color: #6EE7B7;">Class / Grade:</td>
                        <td>${educationLevel}</td>
                      </tr>
                      <tr>
                        <td style="color: #6EE7B7;">City / Area:</td>
                        <td>${city}</td>
                      </tr>
                      <tr>
                        <td style="color: #6EE7B7;">Laptop Compulsory:</td>
                        <td style="color: #CCFF00;">✅ Confirmed bringing own laptop</td>
                      </tr>
                      <tr>
                        <td style="color: #6EE7B7;">GitHub:</td>
                        <td>${githubHandle ? `@${githubHandle}` : "—"}</td>
                      </tr>
                      <tr>
                        <td style="color: #6EE7B7;">Notes:</td>
                        <td>${notes || "—"}</td>
                      </tr>
                    </table>

                    <table width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td align="center">
                          <a href="${SITE_URL}/admin/dashboard" target="_blank" style="display: inline-block; background-color: #CCFF00; color: #042113; text-decoration: none; font-size: 12px; font-weight: 900; padding: 11px 22px; border-radius: 10px; font-family: monospace; text-transform: uppercase;">
                            ⚡ OPEN ADMIN DASHBOARD &rarr;
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;

  try {
    const res = await resend.emails.send({
      from: FROM_EMAIL,
      to: [BOBA_ADMIN_NOTIFY_EMAIL],
      replyTo: email,
      subject: `🧋 ${alreadyRegistered ? "[Updated]" : "New Boba Signup"}${totalSignups ? ` #${totalSignups}` : ""}: ${fullName} (Age ${age}) — ${registrationRef}`,
      html: htmlContent,
    });
    if (res.error) {
      const isRateLimit =
        (res.error as { statusCode?: number; name?: string })?.statusCode === 429 ||
        (res.error as { name?: string })?.name === "daily_quota_exceeded";
      console.warn("Resend rejected Boba admin alert email:", res.error);
      return { success: false, error: res.error, isRateLimit };
    }
    return { success: true, data: res.data };
  } catch (error) {
    console.error("Failed to send Boba admin notification email:", error);
    return { success: false, error, isRateLimit: false };
  }
}


