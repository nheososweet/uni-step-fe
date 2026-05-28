import { type NextRequest, NextResponse } from 'next/server'

// Auth guard tạm thời tắt — đây là base template
// Bật lại bằng cách import PUBLIC_ROUTES, AUTH_REDIRECT, UNAUTH_REDIRECT từ @/config/routes
export function proxy(_request: NextRequest) {
  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)'],
}
