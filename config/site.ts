export const siteConfig = {
  name: 'UniStep',
  description: 'Nền tảng học tập có định hướng dành cho học sinh.',
  url: process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000',
  links: {
    github: 'https://github.com',
  },
} as const
