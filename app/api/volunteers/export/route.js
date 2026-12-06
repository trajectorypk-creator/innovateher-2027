import { connectDB } from '@/lib/mongodb';
import Volunteer from '@/lib/models/Volunteer';
import { getAdmin } from '@/lib/auth';
import { toCSV } from '@/lib/utils';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req) {
  const admin = await getAdmin(req);
  if (!admin) return new Response('Unauthorized', { status: 401 });

  await connectDB();
  const items = await Volunteer.find({}).sort({ createdAt: -1 }).lean();

  const csv = toCSV(items, [
    { label: 'Volunteer ID', value: (v) => v.volId },
    { label: 'Submitted', value: (v) => new Date(v.createdAt).toISOString() },
    { label: 'Role', value: (v) => v.role },
    { label: 'Full Name', value: (v) => v.fullName },
    { label: 'Email', value: (v) => v.email },
    { label: 'Phone', value: (v) => v.phone },
    { label: 'CNIC', value: (v) => v.cnic },
    { label: 'Institution', value: (v) => v.institution },
    { label: 'Education Level', value: (v) => v.educationLevel },
    { label: 'City', value: (v) => v.city },
    { label: 'Motivation', value: (v) => v.motivation },
    { label: 'Status', value: (v) => v.status },
  ]);

  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="innovateher-2027-volunteers.csv"`,
    },
  });
}
