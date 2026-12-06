import { NextResponse } from 'next/server';
import { getAdmin } from '@/lib/auth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req) {
  const admin = await getAdmin(req);
  if (!admin) return NextResponse.json({ admin: null }, { status: 401 });
  return NextResponse.json({ admin: { email: admin.email, name: admin.name } });
}
