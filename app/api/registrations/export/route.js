import { connectDB } from '@/lib/mongodb';
import Registration from '@/lib/models/Registration';
import { getAdmin } from '@/lib/auth';
import { toCSV } from '@/lib/utils';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req) {
  const admin = await getAdmin(req);
  if (!admin) return new Response('Unauthorized', { status: 401 });

  await connectDB();
  const items = await Registration.find({}).sort({ createdAt: -1 }).lean();

  const csv = toCSV(items, [
    { label: 'Registration ID', value: (r) => r.regId },
    { label: 'Submitted', value: (r) => new Date(r.createdAt).toISOString() },
    { label: 'Category', value: (r) => r.category },
    { label: 'Competition', value: (r) => r.competitionName },
    { label: 'Team Type', value: (r) => r.teamType },
    { label: 'Team Size', value: (r) => r.teamSize },
    { label: 'Lead Name', value: (r) => r.lead?.fullName },
    { label: 'Lead Phone', value: (r) => r.lead?.phone },
    { label: 'Lead Email', value: (r) => r.lead?.email },
    { label: 'Lead CNIC/B-Form', value: (r) => r.lead?.cnic },
    { label: 'Institution', value: (r) => r.lead?.institution },
    { label: 'Education Level', value: (r) => r.lead?.educationLevel },
    {
      label: 'Team Members',
      value: (r) => (r.members || []).map((m) => `${m.name} (${m.email || '-'})`).join(' | '),
    },
    { label: 'Fee / Participant', value: (r) => r.feePerParticipant },
    { label: 'Total Fee (PKR)', value: (r) => r.totalFee },
    { label: 'Transaction ID', value: (r) => r.payment?.transactionId },
    { label: 'Referral Code', value: (r) => r.payment?.referralCode },
    { label: 'Payment Status', value: (r) => r.paymentStatus },
    { label: 'Screenshot', value: (r) => r.payment?.screenshot },
  ]);

  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="innovateher-2027-registrations.csv"`,
    },
  });
}
