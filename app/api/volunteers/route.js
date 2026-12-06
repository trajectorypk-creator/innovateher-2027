import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Volunteer from '@/lib/models/Volunteer';
import { getSettings } from '@/lib/settings';
import { getAdmin } from '@/lib/auth';
import { makeVolId } from '@/lib/utils';
import { sendVolunteerEmails } from '@/lib/mailer';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req) {
  try {
    const body = await req.json();
    await getSettings(); // ensures registration open flag is honoured consistently

    const required = ['fullName', 'email', 'phone'];
    for (const f of required) {
      if (!body[f] || !String(body[f]).trim()) {
        return NextResponse.json({ error: `Missing field: ${f}` }, { status: 400 });
      }
    }

    await connectDB();
    let volId = makeVolId();
    for (let i = 0; i < 6; i++) {
      const exists = await Volunteer.exists({ volId });
      if (!exists) break;
      volId = makeVolId();
    }

    const doc = await Volunteer.create({
      volId,
      fullName: body.fullName,
      email: body.email,
      phone: body.phone,
      cnic: body.cnic || '',
      institution: body.institution || '',
      educationLevel: body.educationLevel || '',
      city: body.city || '',
      role: body.role === 'ambassador' ? 'ambassador' : 'volunteer',
      motivation: body.motivation || '',
    });

    // Fire-and-forget email notifications (never block or fail the response).
    sendVolunteerEmails(doc.toObject()).catch((e) =>
      console.error('[mailer] volunteer notification error:', e?.message || e)
    );

    return NextResponse.json({ ok: true, volId: doc.volId });
  } catch (err) {
    console.error('volunteer create error', err);
    return NextResponse.json({ error: 'Application failed. Please try again.' }, { status: 500 });
  }
}

export async function GET(req) {
  const admin = await getAdmin(req);
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  await connectDB();
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get('q') || '').trim();
  const status = searchParams.get('status') || '';
  const role = searchParams.get('role') || '';

  const filter = {};
  if (status) filter.status = status;
  if (role) filter.role = role;
  if (q) {
    const rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [{ volId: rx }, { fullName: rx }, { email: rx }, { institution: rx }];
  }

  const items = await Volunteer.find(filter).sort({ createdAt: -1 }).lean();
  return NextResponse.json({ items, total: items.length });
}
