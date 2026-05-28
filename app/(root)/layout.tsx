import { AppSidebar } from '@/components/app-sidebar'
import { ThemeToggle } from '@/components/common/theme-toggle'
import { LocaleSwitcher } from '@/components/common/locale-switcher'
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import { getLocale } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'

export default async function RootGroupLayout({ children }: { children: React.ReactNode }) {
  const locale = (await getLocale()) as Locale

  return (
    <SidebarProvider>
      <AppSidebar role="student" />
      <SidebarInset>
        {/* ── Sticky header ── */}
        <header className="sticky top-0 z-50 flex h-14 shrink-0 items-center gap-2 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 px-4 transition-[height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <SidebarTrigger className="-ml-1" />
          <div className="ml-auto flex items-center gap-1">
            <LocaleSwitcher locale={locale} />
            <ThemeToggle />
          </div>
        </header>

        {/* ── Page content ── */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
