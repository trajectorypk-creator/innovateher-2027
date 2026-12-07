import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';
import { CATEGORIES, EVENT } from './constants.js';

/**
 * Reusable mailer utility (Nodemailer + Gmail SMTP).
 * All public helpers are fault-tolerant: they never throw and never block a
 * registration from being saved, even when SMTP is not configured.
 */

const HOST = process.env.SMTP_HOST || 'smtp.gmail.com';
const PORT = Number(process.env.SMTP_PORT || 465);
const USER = process.env.SMTP_USER || '';
const PASS = process.env.SMTP_PASS || '';
const ADMIN_NOTIFY = process.env.ADMIN_NOTIFY_EMAIL || '';
const SITE = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '');
const FROM = process.env.SMTP_FROM || (USER ? `"Girls in Tech: InnovateHER 2027" <${USER}>` : '');

let transporter = null;

export function isMailerConfigured() {
  return Boolean(USER && PASS && FROM);
}

function getTransporter() {
  if (!isMailerConfigured()) return null;
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: HOST,
      port: PORT,
      secure: PORT === 465,
      auth: { user: USER, pass: PASS },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 12000,
    });
  }
  return transporter;
}

/** Low-level send. Always resolves; never throws. */
async function sendMail({ to, subject, html, attachments }) {
  if (!to) return { skipped: true, reason: 'no-recipient' };
  if (!isMailerConfigured()) {
    console.warn(`[mailer] SMTP not configured — email to ${to} skipped ("${subject}").`);
    return { skipped: true, reason: 'not-configured' };
  }
  try {
    const info = await getTransporter().sendMail({ from: FROM, to, subject, html, attachments });
    console.log(`[mailer] sent "${subject}" → ${to} (${info.messageId})`);
    return { ok: true, messageId: info.messageId };
  } catch (err) {
    console.error(`[mailer] failed to send to ${to}: ${err?.message || err}`);
    return { ok: false, error: err?.message || String(err) };
  }
}

/* ------------------------------------------------------------------ */
/* Rulebook attachment resolution                                      */
/* ------------------------------------------------------------------ */

export function getRulebookAttachment(competitionSlug) {
  const dir = path.join(process.cwd(), 'public', 'rulebooks');
  const candidates = [
    competitionSlug ? path.join(dir, `${competitionSlug}.pdf`) : null,
    path.join(dir, 'InnovateHER-2027-Rulebook.pdf'),
  ].filter(Boolean);

  for (const file of candidates) {
    try {
      if (fs.existsSync(file) && fs.statSync(file).isFile()) {
        return { filename: path.basename(file), path: file };
      }
    } catch {
      // ignore and continue to fallback
    }
  }
  return null;
}

/* ------------------------------------------------------------------ */
/* HTML template helpers                                               */
/* ------------------------------------------------------------------ */

function esc(value) {
  return String(value ?? '—')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function layout(bodyHtml) {
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /></head>
<body style="margin:0;padding:0;background:#0B0E14;font-family:Arial,Helvetica,sans-serif;color:#cbd5e1;">
  <div style="max-width:640px;margin:0 auto;padding:24px 16px;">
    <div style="background:linear-gradient(135deg,#061A3A 0%,#0B3B59 100%);border-radius:16px 16px 0 0;padding:28px 24px;text-align:center;">
      <p style="margin:0;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#94a3b8;">${esc(EVENT.organizer)}</p>
      <h1 style="margin:8px 0 0;font-size:20px;line-height:1.3;color:#ffffff;letter-spacing:1px;">Girls in Tech: InnovateHER 2027</h1>
      <p style="margin:6px 0 0;font-size:12px;color:#cbd5e1;">${esc(EVENT.tagline)}</p>
    </div>
    <div style="background:#111622;border:1px solid #1E293B;border-top:none;border-radius:0 0 16px 16px;padding:26px 24px;">
      ${bodyHtml}
    </div>
    <p style="text-align:center;font-size:11px;color:#64748b;margin:16px 0 0;line-height:1.7;">
      ${esc(EVENT.organizer)} · ${esc(EVENT.organizerDesc)}<br/>
      ${esc(EVENT.date)} · ${esc(EVENT.time)} · Contact: ${esc(EVENT.contact)}
    </p>
  </div>
</body>
</html>`;
}

function idBadge(regId) {
  return `<div style="text-align:center;border:1px solid rgba(217,130,24,0.5);background:rgba(217,130,24,0.08);border-radius:12px;padding:16px;margin:4px 0 20px;">
    <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#94a3b8;">Registration ID</p>
    <p style="margin:6px 0 0;font-size:22px;font-weight:bold;letter-spacing:2px;color:#F59E0B;">${esc(regId)}</p>
  </div>`;
}

function table(rows) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
    ${rows
      .map(
        (r) =>
          `<tr>
            <td style="padding:7px 0;border-bottom:1px solid #1E293B;color:#64748b;font-size:13px;">${esc(r[0])}</td>
            <td style="padding:7px 0;border-bottom:1px solid #1E293B;color:#e2e8f0;font-size:13px;text-align:right;">${esc(r[1])}</td>
          </tr>`
      )
      .join('')}
  </table>`;
}

function button(href, label) {
  return `<div style="text-align:center;margin:24px 0 4px;">
    <a href="${href}" style="display:inline-block;background:linear-gradient(135deg,#D98218,#F59E0B);color:#0B0E14;text-decoration:none;font-weight:bold;font-size:14px;padding:13px 28px;border-radius:10px;">${esc(label)}</a>
  </div>`;
}

function h2(text) {
  return `<h2 style="margin:0 0 14px;font-size:16px;color:#ffffff;letter-spacing:0.5px;">${esc(text)}</h2>`;
}

function note(text) {
  return `<p style="margin:18px 0 0;font-size:12px;color:#94a3b8;line-height:1.7;">${text}</p>`;
}

function membersList(members = []) {
  if (!members.length) return 'None (Individual registration)';
  return members.map((m, i) => `Member ${i + 1}: ${m.name || '—'}${m.email ? ` (${m.email})` : ''}`).join('\n');
}

function membersHtml(members = []) {
  if (!members.length) return '<p style="margin:0;font-size:13px;color:#64748b;">Individual registration — no additional members.</p>';
  return members
    .map(
      (m, i) =>
        `<div style="border:1px solid #1E293B;border-radius:10px;padding:10px 12px;margin-bottom:8px;">
          <p style="margin:0;font-size:13px;color:#e2e8f0;font-weight:bold;">Member ${i + 1}: ${esc(m.name || '—')}</p>
          <p style="margin:4px 0 0;font-size:12px;color:#94a3b8;">${esc(m.email || '—')} · ${esc(m.phone || '—')} · ${esc(m.institution || '—')} ${m.degreeClass ? `· ${esc(m.degreeClass)}` : ''}</p>
        </div>`
    )
    .join('');
}

/* ------------------------------------------------------------------ */
/* Registration emails                                                 */
/* ------------------------------------------------------------------ */

/**
 * Notify the admin team about a new registration. This is the ONLY email sent
 * when a participant submits the form — participants are not emailed until the
 * admin verifies their payment.
 */
export async function sendAdminRegistrationEmail(reg) {
  if (!reg) return { skipped: true, reason: 'no-registration' };
  const categoryName = CATEGORIES.find((c) => c.id === reg.category)?.name || reg.category;
  const leadName = reg.lead?.fullName || 'Participant';
  const teamLine = reg.teamType === 'team' ? `Team (${reg.teamSize} members)` : 'Individual';
  const fee = `PKR ${Number(reg.totalFee || 0).toLocaleString('en-PK')}`;

  const adminBody = `
    <p style="margin:0 0 18px;font-size:14px;color:#cbd5e1;">A new competition registration has been submitted and is awaiting payment verification.</p>
    ${h2('Registration')}
    ${table([
      ['Registration ID', reg.regId],
      ['Lead Name', reg.lead?.fullName],
      ['Phone / WhatsApp', reg.lead?.phone],
      ['Email', reg.lead?.email],
      ['Institution', reg.lead?.institution],
      ['Education Level', reg.lead?.educationLevel],
      ['Category', categoryName],
      ['Selected Module', reg.competitionName],
      ['Team Type', teamLine],
      ['Total Fee', fee],
      ['Transaction ID', reg.payment?.transactionId],
      ['Referral Code', reg.payment?.referralCode || '—'],
      ['Payment Status', 'Pending Verification'],
    ])}
    <p style="margin:20px 0 8px;font-size:13px;color:#94a3b8;text-transform:uppercase;letter-spacing:1px;">Team Members</p>
    ${membersHtml(reg.members || [])}
    ${reg.payment?.screenshot ? note(`🧾 Payment screenshot: <a href="${SITE}${esc(reg.payment.screenshot)}" style="color:#818cf8;">view file</a>`) : note('🧾 No payment screenshot on record.')}
    ${button(`${SITE}/admin`, 'Review &amp; Verify in Admin Panel')}
  `;

  return sendMail({
    to: ADMIN_NOTIFY,
    subject: `New Registration: ${leadName} — ${reg.competitionName} (${reg.regId})`,
    html: layout(adminBody),
  });
}

/**
 * Confirmation + registration slip email. Sent ONLY after the admin verifies
 * the payment. Goes to the lead participant and any team members with an email.
 */
export async function sendParticipantApprovalEmail(reg) {
  if (!reg) return { skipped: true, reason: 'no-registration' };
  const categoryName = CATEGORIES.find((c) => c.id === reg.category)?.name || reg.category;
  const leadName = reg.lead?.fullName || 'Participant';
  const teamLine = reg.teamType === 'team' ? `Team (${reg.teamSize} members)` : 'Individual';
  const fee = `PKR ${Number(reg.totalFee || 0).toLocaleString('en-PK')}`;

  const recipients = [reg.lead?.email, ...(reg.members || []).map((m) => m.email)]
    .map((e) => String(e || '').trim())
    .filter(Boolean);
  const uniqueRecipients = [...new Set(recipients.map((e) => e.toLowerCase()))];
  if (!uniqueRecipients.length) return { skipped: true, reason: 'no-recipient' };

  const attachment = getRulebookAttachment(reg.competition);
  const attachments = attachment ? [attachment] : [];

  const body = `
    <p style="margin:0 0 18px;font-size:14px;color:#cbd5e1;">Hi <strong style="color:#ffffff;">${esc(leadName)}</strong>,</p>
    <p style="margin:0 0 18px;font-size:14px;color:#cbd5e1;line-height:1.7;">Great news — your payment has been <strong style="color:#ffffff;">verified</strong> and your registration for <strong style="color:#ffffff;">Girls in Tech: InnovateHER 2027</strong> is now <strong style="color:#ffffff;">confirmed</strong>. Please keep this confirmation email safe — it contains your Registration ID and event details.</p>
    ${idBadge(reg.regId)}
    ${h2('Registration Confirmed')}
    ${table([
      ['Participation Category', categoryName],
      ['Selected Module', reg.competitionName],
      ['Team Type', teamLine],
      ['Registration Fee', fee],
      ['Payment Status', 'Verified — Confirmed'],
    ])}
    <p style="margin:20px 0 8px;font-size:13px;color:#94a3b8;text-transform:uppercase;letter-spacing:1px;">Team Members</p>
    ${membersHtml(reg.members || [])}
    ${h2('Event Details')}
    ${table([
      ['Date', EVENT.date],
      ['Time', EVENT.time],
      ['Venue', EVENT.venue],
      ['Participants', EVENT.participants],
      ['Contact', EVENT.contact],
    ])}
    ${h2('Zoom Orientation Session')}
    ${note(`10 days before the event — before <strong style="color:#e2e8f0;">${esc(EVENT.date)}</strong> — a <strong style="color:#e2e8f0;">Zoom meeting</strong> will be held for all registered participants, where full guidance, learning and complete event details will be shared. Watch your inbox for the invitation link.`)}
    ${
      attachment
        ? note(`📎 Your competition rulebook (<strong style="color:#e2e8f0;">${esc(attachment.filename)}</strong>) is attached to this email.`)
        : note(`📎 The rulebook PDF will be shared soon. If you need it urgently, contact us at <strong style="color:#e2e8f0;">${esc(EVENT.contact)}</strong> or reply to this email.`)
    }
  `;

  return sendMail({
    to: uniqueRecipients.join(', '),
    subject: `Registration Confirmed — Girls in Tech: InnovateHER 2027 | ${reg.regId}`,
    html: layout(body),
    attachments,
  });
}

/* ------------------------------------------------------------------ */
/* Volunteer emails                                                    */
/* ------------------------------------------------------------------ */

export async function sendVolunteerEmails(vol) {
  if (!vol) return;
  const roleLabel = vol.role === 'ambassador' ? 'Campus Ambassador' : 'Event Volunteer';

  const volunteerBody = `
    <p style="margin:0 0 18px;font-size:14px;color:#cbd5e1;">Hi <strong style="color:#ffffff;">${esc(vol.fullName)}</strong>,</p>
    <p style="margin:0 0 18px;font-size:14px;color:#cbd5e1;line-height:1.7;">Thank you for applying to join the <strong style="color:#ffffff;">Girls in Tech: InnovateHER 2027</strong> team. Your application has been received and is under review.</p>
    ${idBadge(vol.volId)}
    ${h2('Application Details')}
    ${table([
      ['Reference ID', vol.volId],
      ['Role', roleLabel],
      ['Email', vol.email],
      ['Phone', vol.phone],
      ['Institution', vol.institution || '—'],
      ['City', vol.city || '—'],
      ['Status', 'Pending Review'],
    ])}
    ${h2('Event Details')}
    ${table([
      ['Date', EVENT.date],
      ['Time', EVENT.time],
      ['Venue', EVENT.venue],
      ['Contact', EVENT.contact],
    ])}
    ${note('Our team will contact you after reviewing your application.')}
  `;

  const adminBody = `
    <p style="margin:0 0 18px;font-size:14px;color:#cbd5e1;">A new volunteer / ambassador application has been submitted.</p>
    ${h2('Applicant')}
    ${table([
      ['Reference ID', vol.volId],
      ['Full Name', vol.fullName],
      ['Role', roleLabel],
      ['Email', vol.email],
      ['Phone', vol.phone],
      ['CNIC', vol.cnic || '—'],
      ['Institution', vol.institution || '—'],
      ['Education Level', vol.educationLevel || '—'],
      ['City', vol.city || '—'],
    ])}
    <p style="margin:20px 0 8px;font-size:13px;color:#94a3b8;text-transform:uppercase;letter-spacing:1px;">Motivation</p>
    <div style="border:1px solid #1E293B;border-radius:10px;padding:12px;font-size:13px;color:#cbd5e1;line-height:1.7;">${esc(vol.motivation || '—')}</div>
    ${button(`${SITE}/admin`, 'Review in Admin Panel')}
  `;

  return Promise.all([
    sendMail({
      to: vol.email,
      subject: `Application Received — Girls in Tech: InnovateHER 2027 | ${vol.volId}`,
      html: layout(volunteerBody),
    }),
    sendMail({
      to: ADMIN_NOTIFY,
      subject: `New Volunteer Application: ${vol.fullName} (${vol.volId})`,
      html: layout(adminBody),
    }),
  ]);
}
