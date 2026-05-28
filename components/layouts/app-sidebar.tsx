'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BookOpen, LayoutDashboard, Map, Target, User } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { label: 'Tổng quan', href: '/demo', icon: LayoutDashboard },
  { label: 'Bài học', href: '/demo/lessons', icon: BookOpen },
  { label: 'Luyện tập', href: '/demo/practice', icon: Target },
  { label: 'Lộ trình', href: '/demo/roadmap', icon: Map },
  { label: 'Hồ sơ', href: '/demo/profile', icon: User },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-60 shrink-0 border-r bg-sidebar">
      <div className="flex h-full flex-col">
        <nav className="flex-1 p-3 pt-4">
          <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Học tập
          </p>
          <ul className="space-y-0.5">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150',
                      isActive
                        ? 'bg-primary text-primary-foreground shadow-sm'
                        : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* XP footer */}
        <div className="border-t p-4">
          <div className="flex items-center gap-3 rounded-lg bg-amber-50 p-3 dark:bg-amber-950/30">
            <span className="text-xl">⭐</span>
            <div>
              <p className="text-sm font-semibold">1,240 XP</p>
              <p className="text-xs text-muted-foreground">+120 hôm nay</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
