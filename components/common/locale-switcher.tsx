'use client'

import { useRouter } from 'next/navigation'
import { routing, type Locale } from '@/i18n/routing'
import { Button } from '@/components/ui/button'

const LOCALE_LABELS: Record<Locale, string> = {
  vi: 'VI',
  en: 'EN',
}

export function LocaleSwitcher({ locale }: { locale: Locale }) {
  const router = useRouter()

  function switchLocale(next: Locale) {
    document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=31536000; SameSite=Lax`
    router.refresh() // re-render Server Components, no navigation, no reload
  }

  return (
    <div className="flex gap-0.5">
      {routing.locales.map((loc) => (
        <Button
          key={loc}
          size="sm"
          variant={locale === loc ? 'secondary' : 'ghost'}
          className="h-7 px-2 text-xs font-medium"
          onClick={() => switchLocale(loc)}
        >
          {LOCALE_LABELS[loc]}
        </Button>
      ))}
    </div>
  )
}
