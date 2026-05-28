import Link from 'next/link'
import { ROUTES } from '@/config/routes'

const navItems = [
  { label: 'Dashboard', href: ROUTES.DASHBOARD },
  { label: 'Users', href: ROUTES.USERS },
]

export function AppSidebar() {
  return (
    <aside className="w-60 shrink-0 border-r bg-background">
      <nav className="p-4">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
