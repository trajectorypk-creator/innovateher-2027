import { NextResponse } from 'next/server';
import { getSettings } from '@/lib/settings';
import { getAdmin } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import Settings from '@/lib/models/Settings';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const settings = await getSettings();
    return NextResponse.json({
      venue: settings.venue,
      registrationOpen: settings.registrationOpen,
      bankDetails: settings.bankDetails,
      competitions: settings.competitions,
    });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to load settings' }, { status: 500 });
  }
}

export async function PATCH(req) {
  const admin = await getAdmin(req);
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const body = await req.json();
    await connectDB();
    const update = {};
    if (typeof body.venue === 'string') update.venue = body.venue;
    if (typeof body.registrationOpen === 'boolean') update.registrationOpen = body.registrationOpen;
    if (body.bankDetails) update.bankDetails = body.bankDetails;
    if (Array.isArray(body.competitions)) update.competitions = body.competitions;

    const doc = await Settings.findOneAndUpdate(
      { key: 'global' },
      { $set: update, $setOnInsert: { key: 'global' } },
      { new: true, upsert: true }
    ).lean();

    return NextResponse.json({ ok: true, settings: doc });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 });
  }
}
