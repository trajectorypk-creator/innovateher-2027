import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Registration from '@/lib/models/Registration';
import Volunteer from '@/lib/models/Volunteer';
import { getAdmin } from '@/lib/auth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req) {
  const admin = await getAdmin(req);
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  await connectDB();

  const [total, verified, pending, rejected, revenueAgg, volunteers, byComp, byCategory] =
    await Promise.all([
      Registration.countDocuments({}),
      Registration.countDocuments({ paymentStatus: 'verified' }),
      Registration.countDocuments({ paymentStatus: 'pending' }),
      Registration.countDocuments({ paymentStatus: 'rejected' }),
      Registration.aggregate([
        { $match: { paymentStatus: 'verified' } },
        { $group: { _id: null, total: { $sum: '$totalFee' } } },
      ]),
      Volunteer.countDocuments({}),
      Registration.aggregate([{ $group: { _id: '$competitionName', count: { $sum: 1 } } }]),
      Registration.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }]),
    ]);

  const revenue = revenueAgg?.[0]?.total || 0;

  return NextResponse.json({
    kpis: { total, verified, pending, rejected, revenue, volunteers },
    byCompetition: byComp.map((x) => ({ name: x._id, count: x.count })),
    byCategory: byCategory.map((x) => ({ name: x._id, count: x.count })),
  });
}
