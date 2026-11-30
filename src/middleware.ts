import { NextRequest, NextResponse } from 'next/server';
import { SESSION_COOKIE_NAME, verifySessionToken } from '@/lib/auth';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Block sensitive dotfiles/backups (#13 defense-in-depth)
  if (/^\/(\.env|\.git|.*\.bak|.*\.sql)/i.test(pathname)) {
    return new NextResponse('Not Found', { status: 404 });
  }

  // Force HTTPS in production (#4)
  const proto = request.headers.get('x-forwarded-proto');
  const host = request.headers.get('host') ?? '';
  const isLocalhost = host.startsWith('localhost') || host.startsWith('127.0.0.1');

  if (process.env.NODE_ENV === 'production' && proto === 'http' && !isLocalhost) {
    const httpsUrl = request.nextUrl.clone();
    httpsUrl.protocol = 'https:';
    return NextResponse.redirect(httpsUrl, 301);
  }

  // Enforce server-side role checks on /admin and /driver routes (#1, #2)
  if (pathname.startsWith('/admin') || pathname.startsWith('/driver')) {
    const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
    const session = await verifySessionToken(token);

    if (!session) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('next', pathname);
      return NextResponse.redirect(loginUrl);
    }

    if (pathname.startsWith('/admin') && session.role !== 'admin') {
      return NextResponse.redirect(new URL('/login?error=forbidden', request.url));
    }

    if (pathname.startsWith('/driver') && session.role !== 'driver' && session.role !== 'admin') {
      return NextResponse.redirect(new URL('/login?error=forbidden', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)']
};
