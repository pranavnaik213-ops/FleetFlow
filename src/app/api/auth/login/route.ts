import { NextRequest, NextResponse } from 'next/server';
import { SESSION_COOKIE_NAME, signSessionToken } from '@/lib/auth';
import { UserRole } from '@/types';

interface AccountRecord {
  id: string;
  email: string;
  password: string;
  role: UserRole;
  driverId?: string;
}

// Server-side account directory (roles & driverId are never read from request body)
const ACCOUNTS: AccountRecord[] = [
  {
    id: 'usr-admin-1',
    email: 'admin@fleetflow.local',
    password: process.env.ADMIN_DEMO_PASSWORD || 'Admin@Fleet2026',
    role: 'admin'
  },
  {
    id: 'usr-drv-101',
    email: 'driver@fleetflow.local',
    password: process.env.DRIVER_DEMO_PASSWORD || 'Driver@Fleet2026',
    role: 'driver',
    driverId: 'drv-101'
  }
];

interface RateLimitEntry {
  failures: number;
  lockedUntil: number;
}

const MAX_ATTEMPTS = 5;
const LOCKOUT_MS = 5 * 60 * 1000; // 5 minutes
const loginAttempts = new Map<string, RateLimitEntry>();

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  let body: { email?: unknown; password?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
  }

  const key = `${ip}:${email}`;
  const now = Date.now();
  const record = loginAttempts.get(key);
  if (record && record.lockedUntil > now) {
    const retryAfterSec = Math.ceil((record.lockedUntil - now) / 1000);
    return NextResponse.json(
      { error: `Too many failed attempts. Try again in ${retryAfterSec}s.` },
      { status: 429, headers: { 'Retry-After': String(retryAfterSec) } }
    );
  }

  const account = ACCOUNTS.find((a) => a.email === email);
  const passwordValid = account ? constantTimeEqual(password, account.password) : false;

  if (!account || !passwordValid) {
    const prevFailures = record && record.lockedUntil <= now ? record.failures : 0;
    const failures = prevFailures + 1;
    loginAttempts.set(key, {
      failures,
      lockedUntil: failures >= MAX_ATTEMPTS ? now + LOCKOUT_MS : 0
    });
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  }

  loginAttempts.delete(key);

  const token = await signSessionToken({
    sub: account.id,
    email: account.email,
    role: account.role,
    driverId: account.driverId
  });

  const response = NextResponse.json({
    authenticated: true,
    role: account.role,
    driverId: account.driverId ?? null,
    email: account.email
  });

  response.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 8
  });

  return response;
}
