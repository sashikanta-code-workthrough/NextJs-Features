import { NextResponse } from 'next/server';

export function middleware(): NextResponse {
  // You can add middleware logic here:
  // - Authentication checks
  // - Request logging
  // - Header manipulation
  // - Redirects
  
  // For now, we just pass the request through
  return NextResponse.next();
}

// Configure which routes this middleware should run on
export const config = {
  matcher: [
    // Add routes where middleware should run
    '/employees/:path*',
    '/dashboard/:path*',
    '/profile/:path*',
    '/api/:path*',
  ],
};
