import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Registration from '@/lib/models/Registration';
import { getSettings } from '@/lib/settings';
import { getAdmin } from '@/lib/auth';
import { makeRegId } from '@/lib/utils';
import { COMPETITIONS, computeFee } from '@/lib/constants';
import { sendAdminRegistrationEmail } from '@/lib/mailer';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const LEAD_REQUIRED = ['fullName', 'phone', 'email', 'institution', 'educationLevel'];

export async function POST(req) {
  try {
    const body = await req.json();
    const settings = await getSettings();

    if (!settings.registrationOpen) {
      return NextResponse.json({ error: 'Registration is currently closed.' }, { status: 403 });
    }

    const liveComp = (settings.competitions || []).find((c) => c.id === body.competition);
    const constComp = COMPETITIONS.find((c) => c.id === body.competition);
    if (!liveComp && !constComp) {
      return NextResponse.json({ error: 'Invalid competition selected.' }, { status: 400 });
    }
    if (constComp?.selectable === false) {
      return NextResponse.json({ error: 'This module is included automatically and cannot be selected.' }, { status: 400 });
    }
    // Merge live Settings values (fee / team limits) over the canonical constants
    // so feeMode & normalFee metadata stay authoritative.
    const comp = { ...constComp, ...liveComp, feeMode: constComp?.feeMode || liveComp?.feeMode || 'per-person' };
    if (!['junior', 'senior'].includes(body.category)) {
      return NextResponse.json({ error: 'Invalid category.' }, { status: 400 });
    }

    const lead = body.lead || {};
    for (const field of LEAD_REQUIRED) {
      if (!lead[field] || !String(lead[field]).trim()) {
        return NextResponse.json({ error: `Missing lead field: ${field}` }, { status: 400 });
      }
    }

    const teamType = body.teamType === 'team' ? 'team' : 'individual';
    let teamSize = 1;
    if (teamType === 'team') {
      teamSize = Number(body.teamSize) || comp.minTeam || 2;
      if (teamSize < comp.minTeam) teamSize = comp.minTeam;
      if (teamSize > comp.maxTeam) teamSize = comp.maxTeam;
    }

    let members = Array.isArray(body.members) ? body.members.slice(0, Math.max(0, teamSize - 1)) : [];
    if (teamType === 'team') {
      for (const m of members) {
        if (!m?.name || !String(m.name).trim()) {
          return NextResponse.json({ error: 'All team members need a name.' }, { status: 400 });
        }
      }
    } else {
      members = [];
    }

    if (!body.screenshot || !String(body.screenshot).trim()) {
      return NextResponse.json({ error: 'Payment screenshot is required.' }, { status: 400 });
    }

    await connectDB();

    // Hybrid modules charge a flat team fee for teams and a per-person fee for
    // solo entrants; per-team modules charge a flat fee; per-person modules
    // multiply by team size. `computeFee` centralises this so the frontend and
    // backend always agree (Team 1,500 / Individual 650 for Robo Race & Circuit Design).
    const { unit: feePerParticipant, total: totalFee } = computeFee(comp, { teamType, teamSize });

    let regId = makeRegId();
    for (let i = 0; i < 6; i++) {
      const exists = await Registration.exists({ regId });
      if (!exists) break;
      regId = makeRegId();
    }

    const doc = await Registration.create({
      regId,
      category: body.category,
      competition: comp.id,
      competitionName: comp.name,
      teamType,
      teamSize,
      lead: {
        fullName: lead.fullName,
        phone: lead.phone,
        email: lead.email,
        cnic: lead.cnic || '',
        institution: lead.institution,
        educationLevel: lead.educationLevel,
      },
      members: members.map((m) => ({
        name: m.name || '',
        email: m.email || '',
        phone: m.phone || '',
        educationLevel: m.educationLevel || '',
        institution: m.institution || '',
        degreeClass: m.degreeClass || '',
      })),
      feePerParticipant,
      totalFee,
      payment: {
        screenshot: body.screenshot,
        referralCode: body.referralCode ? String(body.referralCode).trim() : '',
      },
      paymentStatus: 'pending',
    });

    // Notify the admin team only. The participant confirmation/slip email is
    // deliberately withheld until an admin verifies the payment.
    sendAdminRegistrationEmail(doc.toObject()).catch((e) =>
      console.error('[mailer] admin notification error:', e?.message || e)
    );

    return NextResponse.json({
      ok: true,
      regId: doc.regId,
      registration: {
        regId: doc.regId,
        competitionName: doc.competitionName,
        category: doc.category,
        teamType: doc.teamType,
        teamSize: doc.teamSize,
        totalFee: doc.totalFee,
        lead: doc.lead,
        createdAt: doc.createdAt,
      },
    });
  } catch (err) {
    console.error('registration create error', err);
    return NextResponse.json({ error: 'Registration failed. Please try again.' }, { status: 500 });
  }
}

export async function GET(req) {
  const admin = await getAdmin(req);
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  await connectDB();
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get('q') || '').trim();
  const competition = searchParams.get('competition') || '';
  const category = searchParams.get('category') || '';
  const status = searchParams.get('status') || '';

  const filter = {};
  if (competition) filter.competition = competition;
  if (category) filter.category = category;
  if (status) filter.paymentStatus = status;
  if (q) {
    const rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [
      { regId: rx },
      { 'lead.fullName': rx },
      { 'lead.email': rx },
      { 'lead.institution': rx },
    ];
  }

  const items = await Registration.find(filter).sort({ createdAt: -1 }).lean();
  return NextResponse.json({ items, total: items.length });
}
