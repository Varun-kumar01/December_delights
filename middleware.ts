import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { SESSION_COOKIE_NAME } from '@/lib/auth';

// Routes that require admin access
const adminRoutes = ['/admin'];

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Check if the route requires admin access
  if (adminRoutes.some((route) => pathname.startsWith(route))) {
    // Get the session cookie
    const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME);

    if (!sessionCookie) {
      // No session, redirect to login
      return NextResponse.redirect(new URL('/login', request.url));
    }

    // TODO: Verify session and check user role
    // For now, we'll just allow access if there's a session
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
