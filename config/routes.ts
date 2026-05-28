export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  USERS: '/users',
} as const

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES]

export const PUBLIC_ROUTES: string[] = [ROUTES.LOGIN, ROUTES.REGISTER]

export const AUTH_REDIRECT = ROUTES.DASHBOARD
export const UNAUTH_REDIRECT = ROUTES.LOGIN
