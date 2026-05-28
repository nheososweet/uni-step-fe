import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['vi', 'en'],
  defaultLocale: 'vi',
  localePrefix: 'as-needed', // default locale (vi) has no prefix: /dashboard, /users...
})

export type Locale = (typeof routing.locales)[number]
