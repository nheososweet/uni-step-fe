import Link from 'next/link'
import { getLocale } from 'next-intl/server'
import { siteConfig } from '@/config/site'
import { ThemeToggle } from '@/components/common/theme-toggle'
import { LocaleSwitcher } from '@/components/common/locale-switcher'
import type { Locale } from '@/i18n/routing'

export async function AppHeader() {
  const locale = (await getLocale()) as Locale

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between">
        <Link href="/" className="font-semibold">
          {siteConfig.name}
        </Link>
        <div className="flex items-center gap-1">
          <LocaleSwitcher locale={locale} />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
