import { AppHeader } from '@/components/layouts/app-header'
import { AppSidebar } from '@/components/layouts/app-sidebar'
import { AppFooter } from '@/components/layouts/app-footer'

export default function RootGroupLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />
      <div className="flex flex-1">
        <AppSidebar />
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
      <AppFooter />
    </div>
  )
}
