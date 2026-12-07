import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Registration from '@/lib/models/Registration';
import { getAdmin } from '@/lib/auth';
import { sendParticipantApprovalEmail } from '@/lib/mailer';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req, { params }) {
  const admin = await getAdmin(req);
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await connectDB();
  const doc = await Registration.findById(params.id).lean();
  if (!doc) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ item: doc });
}

export async function PATCH(req, { params }) {
  const admin = await getAdmin(req);
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const body = await req.json();
    await connectDB();
    const update = {};
    if (body.paymentStatus) update.paymentStatus = body.paymentStatus;
    if (typeof body.notes === 'string') update.notes = body.notes;

    const doc = await Registration.findByIdAndUpdate(params.id, { $set: update }, { new: true }).lean();
    if (!doc) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    // Participant confirmation/slip email is sent ONLY when the payment is
    // verified, and only once. The atomic claim (guarded on approvalEmailSent)
    // prevents duplicate sends if the status is re-saved or toggled.
    if (body.paymentStatus === 'verified') {
      const claimed = await Registration.findOneAndUpdate(
        { _id: params.id, approvalEmailSent: { $ne: true } },
        { $set: { approvalEmailSent: true, approvalEmailSentAt: new Date() } },
        { new: true }
      ).lean();

      if (claimed) {
        // Non-blocking: never let a mail failure stop the approval from succeeding.
        sendParticipantApprovalEmail(claimed).catch((e) =>
          console.error('[mailer] approval email error:', e?.message || e)
        );
      }
    }

    return NextResponse.json({ ok: true, item: doc });
  } catch (err) {
    return NextResponse.json({ error: 'Update failed' }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  const admin = await getAdmin(req);
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await connectDB();
  const doc = await Registration.findByIdAndDelete(params.id).lean();
  if (!doc) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ ok: true });
}
