import { NextResponse } from 'next/server';
import { verifyAdminToken, COOKIE_NAME } from './lib/auth';

export async function middleware(req) {
  const { pathname } = req.nextUrl;

  const token = req.cookies.get(COOKIE_NAME)?.value;
  const admin = token ? await verifyAdminToken(token) : null;

  if (pathname === '/admin/login') {
    if (admin) return NextResponse.redirect(new URL('/admin', req.url));
    return NextResponse.next();
  }

  if (!admin) {
    const url = new URL('/admin/login', req.url);
    url.searchParams.set('next', pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin', '/admin/:path*'],
};
